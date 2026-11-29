import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, TooltipProps } from "recharts";
import { ResilienceAnalysisResult } from "../../pages/Dashboard";
import { OverlayTrigger, Popover } from "react-bootstrap";

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip bg-white p-3 rounded shadow-sm">
        <p className="mb-2 fw-bold">{label}</p>
        <p className="mb-1 text-primary">
          ER Score: <strong>{payload[0]?.payload.score}</strong>
        </p>
        <p className="mb-0 text-success">
          Market: <strong>{payload[1]?.value?.toFixed(1)}%</strong>
        </p>
      </div>
    );
  }
  return null;
};
interface EmotionalResilienceScoreProps {
  data: ResilienceAnalysisResult[];
  lowestRange: number;
  highestRange: number;
  domain: number[];
  loading: boolean;
  scoreDomain: number[];
  lowestScore: number;
  highestScore: number;
}
const EmotionalResilienceChart: React.FC<EmotionalResilienceScoreProps> = ({
  data,
  lowestRange,
  highestRange,
  domain,
  loading,
  scoreDomain,
  lowestScore,
  highestScore,
}) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleMouseMove = (data: any) => {
    if (data && data.activeTooltipIndex !== undefined) {
      setActiveIndex(data.activeTooltipIndex);
    }
  };

  // Define chart info popover
  const chartInfoPopover = (
    <Popover id="market-emotion-popover" className="shadow-sm" style={{ border: "1px solid rgba(0,0,0,.2)", maxWidth: "320px" }}>
      <Popover.Body className="p-3">
        <h5 className="mb-3 fw-bold" style={{ color: "rgba(13, 15, 23, 0.80)" }}>
          Mindset vs Market Tracker
        </h5>
        <p style={{ fontSize: "0.95rem", color: "rgba(13, 15, 23, 0.85)" }}>
          This chart shows how your Investor Mindset Score responds to market moves.
        </p>
        
        <div className="d-flex align-items-center mb-2">
          <span className="legend-dot" style={{ background: "#3461FF", display: "inline-block", width: "12px", height: "12px", borderRadius: "50%", marginRight: "8px" }}></span>
          <span style={{ fontSize: "0.95rem", color: "rgba(13, 15, 23, 0.85)" }}>Blue line = Your mindset</span>
        </div>
        
        <div className="d-flex align-items-center mb-3">
          <span className="legend-dot" style={{ background: "#00D897", display: "inline-block", width: "12px", height: "12px", borderRadius: "50%", marginRight: "8px" }}></span>
          <span style={{ fontSize: "0.95rem", color: "rgba(13, 15, 23, 0.85)" }}>Green line = Market performance (e.g., Nifty)</span>
        </div>
        
        <p className="mb-0" style={{ fontSize: "0.95rem", color: "rgba(13, 15, 23, 0.85)", fontWeight: "500" }}>
          The goal? Stay steady, even when the market isn't.
        </p>
      </Popover.Body>
    </Popover>
  );

  return (
    <div>
      {/* Title and description */}
      <h5 className="mb-1 d-flex align-items-center" style={{ color: "#0D0F17", fontWeight: "700", fontSize: "1.25rem" }}>
        Mindset vs Market Tracker
        <OverlayTrigger trigger={["hover", "focus"]} placement="auto" overlay={chartInfoPopover}>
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
        Compare how your mindset shifts alongside market movements—find your personal pattern.
      </p>

      <div className="d-flex justify-content-end mb-3">
        <div className="d-flex gap-4">
          <div className="d-flex align-items-center">
            <span className="legend-dot bg-primary me-2"></span>
            ER Score
          </div>
          <div className="d-flex align-items-center">
            <span className="legend-dot bg-success me-2"></span>
            Market
          </div>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: "320px" }}>
        {!loading && (!data || data.length === 0) ? (
          <div className="d-flex justify-content-center align-items-center h-100 text-center">
            <p className="text-muted">Not enough data available to display the analytics.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} onMouseMove={handleMouseMove} onMouseLeave={() => setActiveIndex(null)}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#666" }} dy={10} />
              {/* Left Y-Axis for Feelings */}
              <YAxis
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                // width={100}
                ticks={scoreDomain}
                tickFormatter={(_value, index) => {
                  // First tick (index 0)
                  if (index === 0) {
                    return "LOW";
                  }
                  // Last tick (last index)
                  else if (index === scoreDomain.length - 1) {
                    return "HIGH";
                  }
                  // Middle tick
                  else if (index === Math.floor(scoreDomain.length / 2) && scoreDomain.length % 2 === 1) {
                    return "MEDIUM";
                  }
                  // All other ticks
                  return "";
                }}
                domain={[lowestScore - 1, highestScore + 1]}
                allowDataOverflow={true}
                interval={0}
                tick={{ fill: "#666" }}
              />
              {/* Right Y-Axis for Percentages */}
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[lowestRange, highestRange]}
                ticks={domain}
                tickFormatter={(value) => `${value}%`}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="score"
                stroke="#3461FF"
                strokeWidth={2}
                dot={{ r: 4, fill: "#3461FF" }}
                activeDot={{ r: 6 }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="market"
                stroke="#00D897"
                strokeWidth={2}
                dot={{ r: 4, fill: "#00D897" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default EmotionalResilienceChart;
