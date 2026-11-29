import React from "react";
import { Row, Col, OverlayTrigger, Popover } from "react-bootstrap";

interface EmotionalResilienceScoreProps {
  score: number;
  weekChange: number;
  averageScore: number;
  trend: "Improving" | "Declining" | "Neutral";
  loading: boolean;
}

const EmotionalResilienceScore: React.FC<EmotionalResilienceScoreProps> = ({ score, weekChange, averageScore, trend, loading }) => {
  const renderScoreCircle = () => {
    const radius = 110;
    const strokeWidth = 15;
    const normalizedRadius = radius - strokeWidth * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (score / 100) * circumference;
    const getStrengthLabel = (score: number) => {
      if (score < 24) return "Needs Focus";
      if (score < 49) return "Building";
      if (score < 74) return "Developing";
      if (score < 90) return "Strong";
      return "Exceptional";
    };
    return (
      <div className="position-relative" style={{ width: radius * 2, height: radius * 2 }}>
        <svg height={radius * 2} width={radius * 2}>
          <circle stroke="#E8EFF7" fill="transparent" strokeWidth={strokeWidth} r={normalizedRadius} cx={radius} cy={radius} stroke-linecap="round" />
          <circle
            stroke="#00B386"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            transform={`rotate(-90 ${radius} ${radius})`} // <- This is the key fix
            strokeLinecap="round"
          />
        </svg>
        <div className="position-absolute top-50 start-50 translate-middle text-center">
          <h4 className="mb-0">{score}</h4>
          <div className="">{getStrengthLabel(score)}</div>
          <div className="small text-center" style={{ color: weekChange > 0 ? "#00B386" : "red" }}>
            <div>
              <i className={weekChange > 0 ? "bi bi-arrow-up-short" : "bi bi-arrow-down-short"}></i> {weekChange} %
            </div>
            <div>Last 7 check-in</div>
          </div>
        </div>
      </div>
    );
  };

  // Define popover for ER score interpretation
  const erScorePopover = (
    <Popover id="er-score-popover" className="shadow-sm">
      <Popover.Body className="p-3">
        <p
          className="mb-3"
          style={{
            color: "rgba(13, 15, 23, 0.80)",
            fontWeight: "400",
            fontSize: "0.9rem",
          }}
        >
          Your score is based on your mood, emotions, and decision influences. It ranges from 0 to 100:
        </p>
        <div className="mb-2">
          <div style={{ color: "#00B386", fontWeight: "bold" }}>90–100: Exceptional</div>
          <div className="small">Mastery over emotional reactions</div>
        </div>

        <div className="mb-2">
          <div style={{ color: "#2851CE", fontWeight: "bold" }}>75–89: Strong</div>
          <div className="small">Good control, consistent mindset</div>
        </div>

        <div className="mb-2">
          <div style={{ color: "#BFC13F", fontWeight: "bold" }}>50–74: Developing</div>
          <div className="small">Growing awareness, some lapses</div>
        </div>

        <div className="mb-2">
          <div style={{ color: "#FD9418", fontWeight: "bold" }}>25–49: Building</div>
          <div className="small">Often triggered emotionally</div>
        </div>

        <div className="mb-3">
          <div style={{ color: "#EB5B3C", fontWeight: "bold" }}>0–24: Needs Focus</div>
          <div className="small">Decisions heavily driven by emotion</div>
        </div>

        <p
          className="mb-0"
          style={{
            color: "rgba(13, 15, 23, 0.80)",
            fontWeight: "400",
            fontSize: "0.9rem",
          }}
        >
          Higher scores mean you're calm, aware, and aligned with your plan—even during market swings.
        </p>
      </Popover.Body>
    </Popover>
  );

  // Define condition for no data. Adjust this condition as needed.
  const noData = !loading && score === 0 && weekChange === 0 && averageScore === 0 && trend === "Neutral";

  return (
    <div>
      <div className="mb-3">
        <h5 className="mb-1 d-flex align-items-center" style={{ color: "#0D0F17", fontWeight: "700", fontSize: "1.25rem" }}>
          Investor Mindset Score
          <OverlayTrigger trigger={["hover", "focus"]} placement="auto" overlay={erScorePopover}>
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
          A simple score that reflects how emotionally steady and self-aware you are when making market decisions.
        </p>
      </div>

      {/* Content */}
      {noData ? (
        <div className="d-flex justify-content-center align-items-center text-center" style={{ minHeight: "350px" }}>
          <p className="text-muted">Not enough data available to display the analytics.</p>
        </div>
      ) : (
        <>
          {" "}
          <div className="d-flex justify-content-center mb-4 mt-4">{renderScoreCircle()}</div>
          <Row className="g-3">
            <Col xs={6}>
              <div
                className=""
                style={{
                  borderRadius: "10px",
                  border: "1px solid rgba(13, 15, 23, 0.20)",
                  background: "#FFF",
                  padding: "10px 20px",
                }}
              >
                <div className="text-muted mb-1">Last 7 Check-in Average</div>
                <div className="h5 fw-bold mb-0">{averageScore}</div>
              </div>
            </Col>
            <Col xs={6}>
              <div
                className=""
                style={{
                  borderRadius: "10px",
                  border: "1px solid rgba(13, 15, 23, 0.20)",
                  background: "#FFF",
                  padding: "10px 20px",
                }}
              >
                <div className="text-muted mb-1">Trend</div>
                <div
                  className="h5 mb-0"
                  style={trend === "Declining" ? { color: "red", fontWeight: "600" } : { color: "#00B386", fontWeight: "600" }}
                >
                  <i className={trend === "Declining" ? "bi bi-arrow-down-short" : trend === "Improving" ? "bi bi-arrow-up-short" : "bi"}></i> {trend}
                </div>
              </div>
            </Col>
          </Row>
        </>
      )}
    </div>
  );
};

export default EmotionalResilienceScore;
