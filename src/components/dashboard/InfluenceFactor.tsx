import React from "react";
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, YAxis } from "recharts";
import { influenceFactor } from "../../pages/Dashboard";
import { OverlayTrigger, Popover } from "react-bootstrap";

interface InfluenceFactorProps {
  factors: influenceFactor[];
  loading: boolean;
}

const InfluenceFactor: React.FC<InfluenceFactorProps> = ({ factors, loading }) => {

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div
          className="bg-white p-3 rounded shadow-sm"
          style={{
            border: "1px solid rgba(13, 15, 23, 0.10)",
            borderRadius: "12px",
          }}
        >
          <h6 className="mb-3" style={{ fontWeight: "600" }}>
            {data.factor}
          </h6>

          <div className="d-flex justify-content-between mb-2">
            <div>
              <div style={{ color: "rgba(13, 15, 23, 0.60)", fontSize: "14px" }}>Frequency</div>
              <div style={{ fontWeight: "500" }}>{data.percentage}% of entries</div>
            </div>
          </div>

          <div className="mt-3">
            <div style={{ color: "rgba(13, 15, 23, 0.60)", fontSize: "14px", marginBottom: "8px" }}>Common Moods</div>
            <div className="d-flex gap-2">
              <span
                className="px-3 py-1 rounded fw-bold"
                style={{
                  background: "#F1F5FF",
                  color: "#2851CE",
                  fontSize: "0.875rem",
                }}
              >
                {data.commonEmotions.length > 1 ? data.commonEmotions[0] : 0}
              </span>
              <span
                className="px-3 py-1 rounded fw-bold"
                style={{
                  background: "rgba(52, 97, 255, 0.10)",
                  color: "#2851CE",
                  fontSize: "0.875rem",
                }}
              >
                {data.commonEmotions.length > 1 ? data.commonEmotions[1] : 0}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  // Define influence factor info popover
  const influenceFactorPopover = (
    <Popover id="influence-factor-popover" className="shadow-sm" style={{ border: "1px solid rgba(0,0,0,.2)", maxWidth: "320px" }}>
      <Popover.Body className="p-3">
        <h5 className="mb-3 fw-bold" style={{ color: "rgba(13, 15, 23, 0.80)" }}>How to Interpret This Chart</h5>
        <div>
          This chart shows how different factors (industry trends, company news, global events, market volatility) impact your investment sentiment. Each factor's influence is displayed to help you understand what shapes your emotional and decision-making patterns in the market.
        </div>
      </Popover.Body>
    </Popover>
  );

  return (
    <div>
      {/* Title and description */}
      <h5 className="mb-1 d-flex align-items-center" style={{ color: "#0D0F17", fontWeight: "700", fontSize: "1.25rem" }}>
        Influence Factor Chart
        <OverlayTrigger trigger={["hover", "focus"]} placement="auto" overlay={influenceFactorPopover}>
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
        What’s Impacting Your Investment Sentiment?
      </p>

      {/* Chart */}
      <div className="mt-2" style={{ height: "350px" }}>
        {!loading && (!factors || factors.length === 0) ? (
          <div className="d-flex justify-content-center align-items-center text-center h-100">
            <p className="text-muted">Not enough data available to display the analytics.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={factors}
              layout="vertical"
              // onMouseMove={(data) => {
              //   if (data.activeLabel) {
              //     setHoveredBar(data.activeLabel);
              //   }
              // }}
              // onMouseLeave={() => setHoveredBar(null)}
            >
              <XAxis
                type="number"
                domain={[0, 24]}
                tickCount={5}
                ticks={[0, 5, 10, 15, 20, 25]}
                tickFormatter={(value) => `${value}%`}
                axisLine={true}
                tickLine={true}
              />

              <YAxis type="category" dataKey="factor" axisLine={true} tickLine={false} width={80} tick={{ fill: "#666", fontSize: 13 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="percentage" fill="#2851CE" barSize={30} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default InfluenceFactor;
