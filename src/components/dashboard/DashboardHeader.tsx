import React from "react";
import { Row, Col, Button, Dropdown, Popover, OverlayTrigger } from "react-bootstrap";
import { DashboardMarketCard } from "../../pages/Dashboard";
import MarketCard from "../investor-reflection/MarketCard";
import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import toast from "react-hot-toast";
import { getFormattedDate } from "../../utils/datesFunctions";

interface DashboardHeaderProps {
  userName: string;
  highVolatilityDays: number;
  weekChange: number;
  fetchResilienceData: (fromDate: string, toDate: string) => void;
  marketData: DashboardMarketCard;
  handleAnalyseButtonClick:()=>void
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ userName, fetchResilienceData, marketData,handleAnalyseButtonClick }) => {
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [selectedTimeline, setSelectedTimeline] = useState("Monthly");

  // Update date range based on timeline
  const updateDateRange = async (timeline: string, callFunc?: boolean) => {
    const today = new Date();
    const end = new Date(today);
    const start = new Date(today);

    switch (timeline) {
      case "Weekly":
        start.setDate(today.getDate() - 7);
        break;
      case "Monthly":
        start.setDate(today.getDate() - 30);
        break;
      case "Yearly":
        start.setDate(today.getDate() - 365);
        break;
      default:
        start.setDate(today.getDate() - 30);
    }

    setStartDate(start);
    setEndDate(end);
    setSelectedTimeline(timeline);
    if (callFunc) {
      await analyzeScore(getFormattedDate(start), getFormattedDate(end));
    }
  };

  useEffect(() => {
    updateDateRange("Monthly", true);
  }, []);

  async function analyzeScore(fromDate: string, toDate: string) {
    await fetchResilienceData(fromDate, toDate);
  }

  return (
    <div
      className="dashboard-header p-4 rounded-4 bg-primary text-white mb-4"
      style={{
        borderRadius: "20px",
        border: "1px solid rgba(13, 15, 23, 0.20)",
        background: "linear-gradient(90deg, #0B32AC 0%, #2851CE 50.5%, #4672F6 100%)",
        boxShadow: "0px 5px 30px -10px rgba(40, 81, 206, 0.50)",
        position: "relative",
      }}
    >
      {/* Circle background */}
      <div
        className="d-none d-md-block"
        style={{
          position: "absolute",
          width: "40%",
          paddingBottom: "40%",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.05)",
          top: "10%",
          left: "5%",
          zIndex: 0,
        }}
      />

      <Row className="position-relative">
        <Col xs={12} lg={8}>
          <div className="d-flex flex-column flex-md-row align-items-md-center gap-2 gap-md-4">
            <h2
              className="mb-2 mb-md-0"
              style={{
                color: "#FFF",
                fontSize: "clamp(1.25rem, 4vw, 1.75rem)",
                fontStyle: "normal",
                fontWeight: 700,
                lineHeight: "1.3",
              }}
            >
              Hi {userName}!
            </h2>
            <span className="text-light">Let’s Decode Your Market Mindset</span>
          </div>

          <Row className="mt-3 gy-3 align-items-end">
            {/* Date Picker Group */}
            <Col xs={12} md="auto" className="d-flex gap-2 flex-wrap">
              <div>
                <span className="d-block mb-1 text-white" style={{ fontSize: "0.9rem", fontWeight: 400 }}>
                  Start Date
                </span>
                <div
                  style={{
                    fontWeight: 400,
                    padding: "10px 15px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.20)",
                    background: "rgba(255, 255, 255, 0.10)",
                    color: "#fff",
                    height: "44px",
                    width: "150px",
                  }}
                >
                  <DatePicker
                    selected={startDate}
                    onChange={(date: Date | null) => {
                      if (date && endDate && date > endDate) {
                        toast.error("Start date cannot be greater than end date");
                        return;
                      }
                      if (date) setStartDate(date);
                    }}
                    startDate={startDate}
                    endDate={endDate}
                    selectsStart
                    placeholderText="Start Date"
                    dateFormat="dd MMM yyyy"
                    className="form-control bg-transparent border-0 text-white p-0 h-100"
                    popperPlacement="bottom-start"
                  />
                </div>
              </div>

              <div>
                <span className="d-block mb-1 text-white" style={{ fontSize: "0.9rem", fontWeight: 400 }}>
                  End Date
                </span>
                <div
                  style={{
                    fontWeight: 400,
                    padding: "10px 15px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.20)",
                    background: "rgba(255, 255, 255, 0.10)",
                    color: "#fff",
                    height: "44px",
                    width: "150px",
                  }}
                >
                  <DatePicker
                    selected={endDate}
                    onChange={(date: Date | null) => {
                      if (date && startDate && date < startDate) {
                        toast.error("End date cannot be less than start date");
                        return;
                      }
                      if (date) setEndDate(date);
                    }}
                    startDate={startDate}
                    endDate={endDate}
                    selectsEnd
                    minDate={startDate ?? undefined}
                    placeholderText="End Date"
                    dateFormat="dd MMM yyyy"
                    className="form-control bg-transparent border-0 text-white p-0 h-100"
                    popperPlacement="bottom-start"
                  />
                </div>
              </div>
            </Col>

            {/* Timeline Dropdown */}
            <Col xs={12} md="auto">
              <span className="d-block mb-1 text-white" style={{ fontSize: "0.9rem", fontWeight: 400 }}>
                Timeline
              </span>
              <Dropdown className="w-100">
                <Dropdown.Toggle
                  className="w-100"
                  style={{
                    fontWeight: "400",
                    padding: "5px 15px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.20)",
                    background: "rgba(255, 255, 255, 0.10)",
                    minWidth: "8.5rem",
                    height: "44px",
                    color: "#fff",
                  }}
                >
                  <span className="me-4">{selectedTimeline}</span>
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => updateDateRange("Weekly")}>Weekly</Dropdown.Item>
                  <Dropdown.Item onClick={() => updateDateRange("Monthly")}>Monthly</Dropdown.Item>
                  <Dropdown.Item onClick={() => updateDateRange("Yearly")}>Yearly</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Col>

            {/* Analyze Button */}
            <Col xs={12} md="auto">
              <Button
                className="w-100"
                style={{
                  height: "44px",
                  borderRadius: "10px",
                  background: "#FFF",
                  color: "#2851CE",
                  fontWeight: 600,
                  padding: "5px 30px",
                }}
                onClick={() => {
                  analyzeScore(getFormattedDate(startDate), getFormattedDate(endDate))
                   handleAnalyseButtonClick()}}
              >
                Analyze
              </Button>
            </Col>
          </Row>
        </Col>

        <Col xs={12} lg={4} className="mt-3 mt-lg-0 d-flex justify-content-center">
          <MarketCard
            title="Nifty 50"
            changeAmount={marketData.changeAmount}
            changePercent={marketData.changePercent}
            closing={marketData.closing}
            gradient="linear-gradient(114deg, #E0FFDD 0%, #FFF 100%)"
            loading={marketData.closing === 0}
          ></MarketCard>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardHeader;
