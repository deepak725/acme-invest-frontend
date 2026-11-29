import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, TooltipProps } from "recharts";
import { MarketEmotionResult } from "../../pages/Dashboard";
import { OverlayTrigger, Popover } from "react-bootstrap";

interface MarketEmotionChartScoreProps {
  marketEmotionResult: MarketEmotionResult[];
  lowestRange: number;
  highestRange: number;
  domain: number[];
  loading: boolean;
}
const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip bg-white p-3 rounded shadow-sm">
        <p className="mb-2 fw-bold">{label}</p>
        <p className="mb-1 text-primary">
          Emotion : <strong>{payload[0]?.payload.emotion}</strong>
        </p>
        <p className="mb-0 text-success">
          Market: <strong>{payload[1]?.value?.toFixed(1)}%</strong>
        </p>
        <div
          className="mt-3 px-2 py-1 rounded"
          style={{
            background: "rgba(235, 91, 60, 0.10)",
            color: "#EB5B3C",
            fontWeight: "600",
            border: "1px solid #EB5B3C",
          }}
        >
          Volatile Day: {payload[0]?.payload.market > 0 ? "UP" : "DIP"}
        </div>
      </div>
    );
  }
  return null;
};

const MarketEmotionChart: React.FC<MarketEmotionChartScoreProps> = ({ marketEmotionResult, domain, highestRange, lowestRange, loading }) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleMouseMove = (data: any) => {
    if (data && data.activeTooltipIndex !== undefined) {
      setActiveIndex(data.activeTooltipIndex);
    }
   
  };

  // Define chart info popover
  const chartInfoPopover = (
    <Popover id="chart-info-popover" className="shadow-sm" style={{ border: "1px solid rgba(0,0,0,.2)" }}>
      <Popover.Body className="p-3">
        <h5 className="mb-3 fw-bold" style={{ color: "rgba(13, 15, 23, 0.80)" }}>
        Market Trends (Green Line) vs. Emotional Stability (Blue Line)
        </h5>
        <ul className="ps-3 mb-0">
          <li className="mb-2">Track how your comfort level aligns with real-time market fluctuations</li>
          <li>Spot patterns between emotional reactions and actual market movements</li>
        </ul>
      </Popover.Body>
    </Popover>
  );

  return (
    <div>
      {/* Title and description */}
      <h5 className="mb-1 d-flex align-items-center" style={{ color: "#0D0F17", fontWeight: "700", fontSize: "1.25rem" }}>
        Market Sentiment Tracker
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
        Your Emotional Response vs. Market Trends
      </p>

      <div className="d-flex justify-content-end mb-3">
        <div className="d-flex gap-4">
          <div className="d-flex align-items-center">
            <span className="legend-dot bg-primary me-2"></span>
            Mood
          </div>
          <div className="d-flex align-items-center">
            <span className="legend-dot bg-success me-2"></span>
            Market
          </div>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: "320px" }}>
        {!loading && (!marketEmotionResult || marketEmotionResult.length === 0) ? (
          <div className="d-flex justify-content-center align-items-center h-100 text-center">
            <p className="text-muted">Not enough data available to display the analytics.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={marketEmotionResult} onMouseMove={handleMouseMove} onMouseLeave={() => setActiveIndex(null)}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: "#666" }} dy={10} />
              {/* Left Y-Axis for Feelings */}
              <YAxis
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                width={100}
                domain={[-4,4]}
                ticks={[-4, -3, -2, 0, 2, 3, 4]}
                tickFormatter={(value)=>{
                  if(value === -4)
                  {
                    return 'Uncomfortable'
                  }else if(value === 0)
                  {
                    return 'Neutral'
                  }else if(value === 4)
                  {
                    return 'Comfortable'
                  }
                  return ''
                }}
                tick={{ fill: "#666" }}
                fontSize={13}
              />
              {/* Right Y-Axis for Percentages */}
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[highestRange, lowestRange]}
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

export default MarketEmotionChart;
