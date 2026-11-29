import React, { useState, useEffect } from "react";
import { Row, Col, OverlayTrigger, Popover, Tooltip } from "react-bootstrap";
import { CheckinEntry } from "../../pages/Dashboard";
import { Link } from "react-router-dom";
import { useMarketMindsetRecord } from "../../context/useMarketMindsetRecord";
import { useUser } from "../../context/useUser";

interface ReflectionStreakProps {
  streakDays: number;
  totalDays: number;
  lastDays: CheckinEntry[];
  nextMileStone: number;
  loading: boolean;
  isButtonDisabled: boolean;
  nextReflectionTime: string;
}

const ReflectionStreak: React.FC<ReflectionStreakProps> = ({
  streakDays = 5,
  totalDays = 24,
  lastDays,
  nextMileStone,
  loading,
  isButtonDisabled,
  nextReflectionTime,
}) => {
  const renderProgressCircle = () => {
    const radius = 65;
    const strokeWidth = 10;
    const normalizedRadius = radius - strokeWidth * 2;
    const circumference = normalizedRadius * 2 * Math.PI;

    // Adjusted calculation based on nextMileStone
    const progress = Math.min(streakDays / nextMileStone, 1); // Ensure it doesn't exceed 1
    const strokeDashoffset = circumference - progress * circumference;

    return (
      <div className="progress-circle position-relative rounded-circle">
        <svg height={radius * 2} width={radius * 2}>
          <circle
            stroke="rgba(13, 15, 23, 0.1)"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            strokeLinecap="round"
          />
          <circle
            stroke="#2851CE"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            strokeLinecap="round"
            transform={`rotate(-90 ${radius} ${radius})`} // Ensures progress starts from the top
          />
        </svg>
        <div className="progress-text position-absolute top-50 start-50 translate-middle text-center">
          <h4 className="mb-0">{streakDays}</h4>
          <small>Days</small>
        </div>
      </div>
    );
  };

  // Define streak info popover
  const streakInfoPopover = (
    <Popover id="streak-info-popover" className="shadow-sm" style={{ border: "1px solid rgba(0,0,0,.2)" }}>
      <Popover.Body className="p-3">
        <h5 className="mb-3 fw-bold" style={{ color: "rgba(13, 15, 23, 0.80)" }}>
          Visual representation of your check-in history
        </h5>
        <div className="mb-3">
          <div className="d-flex align-items-start">
            <div
              className="me-2 mt-1"
              style={{ width: "20px", height: "20px", backgroundColor: "#2851CE", borderRadius: "4px", flexShrink: 0 }}
            ></div>
            <div>
              <div className="fw-bold">Completed</div>
              <div>Days you logged a check-in</div>
            </div>
          </div>
        </div>
        <div className="mb-3">
          <div className="d-flex align-items-start">
            <div
              className="me-2 mt-1"
              style={{ width: "20px", height: "20px", backgroundColor: "rgba(40, 81, 206, 0.3)", borderRadius: "4px", flexShrink: 0 }}
            ></div>
            <div>
              <div className="fw-bold">Ongoing</div>
              <div>Active streak continuation</div>
            </div>
          </div>
        </div>
        <div className="mb-3">
          <div className="d-flex align-items-start">
            <div
              className="me-2 mt-1"
              style={{ width: "20px", height: "20px", backgroundColor: "#f8f9fa", border: "1px solid #dee2e6", borderRadius: "4px", flexShrink: 0 }}
            ></div>
            <div>
              <div className="fw-bold">Missed</div>
              <div>Days skipped</div>
            </div>
          </div>
        </div>
        <div className="mt-3">
          <div className="d-flex align-items-start">
            <span className="me-2 mt-1" role="img" aria-label="fire" style={{ flexShrink: 0 }}>
              🔥
            </span>
            <div>
              <div className="fw-bold">Streak:</div>
              <div>Keep the momentum going! Total consecutive days tracked.</div>
            </div>
          </div>
        </div>
      </Popover.Body>
    </Popover>
  );

  // Tooltip for disabled button
  const disabledButtonTooltip = (
    <Popover id="disabled-button-popover" className="shadow-sm" style={{ border: "1px solid rgba(0,0,0,.2)", borderRadius: "10px" }}>
      <Popover.Body className="px-3 py-2 text-center">
        <div style={{ color: "rgba(13, 15, 23, 0.80)", fontWeight: 600, fontSize: "0.9rem" }}>Next Check-In:</div>
        <div style={{ color: "rgba(13, 15, 23, 0.80)", fontSize: "0.9rem", fontWeight: 500 }}>{nextReflectionTime}</div>
      </Popover.Body>
    </Popover>
  );

  // Define condition for no data
  const noData = !loading && (!lastDays || lastDays.length === 0);
  return (
    <div>
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div>
          <h5 className="mb-1 d-flex align-items-center" style={{ color: "#0D0F17", fontWeight: "700", fontSize: "1.25rem" }}>
            Streak Tracker
            <OverlayTrigger trigger={["hover", "focus"]} placement="auto" overlay={streakInfoPopover}>
              <i
                className="ms-2 bi bi-info-circle text-muted"
                style={{ color: "rgba(13, 15, 23, 0.8)", fontSize: "clamp(0.8rem, 1vw, 1rem)", cursor: "pointer" }}
              ></i>
            </OverlayTrigger>
          </h5>
          <p
            className="text-muted mb-0"
            style={{
              color: "rgba(13, 15, 23, 0.80)",
              fontWeight: "400",
              fontSize: "0.9rem",
            }}
          >
            Track your daily investment mindfulness
          </p>
        </div>
        <div className="text-end d-flex flex-column flex-md-row align-items-md-start justify-content-md-end gap-2 gap-md-3">
          <div>
            <span className="text-muted" style={{ color: "#0D0F17", fontSize: "1.15rem" }}>
              Total days tracked:{" "}
            </span>
            <span className="fw-bold" style={{ color: "#0D0F17", fontSize: "1.25rem" }}>
              {totalDays}
            </span>
          </div>
          {isButtonDisabled ? (
            <div className="d-flex flex-column align-items-end">
              {/* <OverlayTrigger placement="top" trigger={["hover", "click"]} delay={{ show: 0, hide: 0 }} overlay={disabledButtonTooltip}> */}
                <button
                  type="button"
                  disabled
                  className="start-reflection-button"
                  style={{
                    backgroundColor: "#F0F0F0",
                    color: "rgba(13, 15, 23, 0.60)",
                    cursor: "not-allowed",
                    marginRight: "0",
                  }}
                >
                  <i className="bi-clipboard-check-fill me-1"></i> Check-In
                </button>
              {/* </OverlayTrigger> */}
              <div
                className="mt-1 d-flex flex-column flex-md-row align-items-end align-items-md-center justify-content-end gap-1"
                style={{ fontSize: "0.85rem", color: "rgba(13, 15, 23, 0.70)" }}
              >
                <span style={{ fontWeight: 600 }}>Next Check-In:</span>
                <span>{nextReflectionTime}</span>
              </div>
            </div>
          ) : (
            <Link to={"/investor-reflection"}>
              <button type="submit" className="start-reflection-button">
                <i className="bi-clipboard-check-fill me-1"></i> Check-In
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Content */}
      {noData ? (
        <div className="d-flex justify-content-center align-items-center text-center" style={{ minHeight: "200px" }}>
          <p className="text-muted">Not enough data available to display the analytics.</p>
        </div>
      ) : (
        <>
          <Row className="align-items-center gy-4 flex-column flex-md-row">
            <Col md={4} className="d-flex justify-content-center justify-content-md-start">
              <div className="d-flex flex-column align-items-center align-items-md-start">
                {renderProgressCircle()}
                <p className="mt-0 mb-0 text-center fw-bold">Next milestone {nextMileStone} Days</p>
              </div>
            </Col>

            <Col md={8} className="d-flex justify-content-center justify-content-md-end">
              <div className="w-100" style={{ maxWidth: 600 }}>
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
                  <p className="mb-0">Last recent days</p>
                  <div className="d-flex flex-wrap gap-3 flex-md-nowrap align-items-center">
                    <div className="d-flex align-items-center me-3">
                      <span className="status-dot bg-primary me-2"></span>
                      Complete
                    </div>
                    <div className="d-flex align-items-center me-3">
                      <span className="status-dot bg-primary-light me-2"></span>
                      Incomplete
                    </div>
                    <div className="d-flex align-items-center me-3">
                      <span className="status-dot bg-light me-2"></span>
                      Missed
                    </div>
                  </div>
                </div>

                <div className="d-flex gap-2 mb-3 flex-wrap">
                  {lastDays.map((day, index) => (
                    <OverlayTrigger
                      key={index}
                      placement="top"
                      trigger={["hover", "click"]}
                      delay={{ show: 0, hide: 0 }}
                      overlay={
                        <Popover
                          id={`popover-day-${index}`}
                          className="shadow-sm"
                          style={{ border: "1px solid rgba(0,0,0,.2)", borderRadius: "10px" }}
                        >
                          <Popover.Body className="px-3 py-2 text-center">
                            <div style={{ color: "rgba(13, 15, 23, 0.80)", fontWeight: 600, fontSize: "0.9rem" }}>
                              {new Date(day.date).toLocaleDateString(undefined, {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}
                            </div>
                            <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                              {day.status === "COMPLETE" ? "Complete" : day.status === "INCOMPLETE" ? "Incomplete" : "Missed"}
                            </div>
                          </Popover.Body>
                        </Popover>
                      }
                    >
                      <div
                        className={`streak-day rounded ${
                          day.status === "COMPLETE" ? "bg-primary" : day.status === "INCOMPLETE" ? "bg-primary-light" : "bg-light"
                        }`}
                        style={{
                          width: "35px",
                          height: "80px",
                          cursor: "pointer",
                        }}
                      />
                    </OverlayTrigger>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </>
      )}
    </div>
  );
};

export default ReflectionStreak;
