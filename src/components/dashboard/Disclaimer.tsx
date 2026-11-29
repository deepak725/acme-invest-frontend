// File: components/dashboard/Disclaimer.tsx
import React, { useState } from "react";
import { Card, Row, Col, Button } from "react-bootstrap";

const Disclaimer: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      className="h-100 p-2 pb-1"
      style={{
        borderRadius: "20px",
        boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)",
        border: "1px solid rgba(255, 149, 0, 0.3)",
        background: "rgba(255, 249, 235, 0.5)",
      }}
    >
      <Card.Body>
        <div className="mb-3">
          <h5 className="mb-1 d-flex align-items-center" style={{ color: "#0D0F17", fontWeight: "700", fontSize: "1.25rem" }}>
            <i className="bi bi-exclamation-triangle-fill me-2" style={{ color: "#FF9500" }}></i>
            Disclaimer
          </h5>
        </div>

        <Row className="g-3">
          <Col xs={12}>
            <p className="mb-2">
              Market Mindset is a self-awareness tool designed to help investors track their emotions, understand behavioral patterns, and develop
              better decision-making habits.
            </p>

            <p className="mb-2">
              The market data presented (e.g., Nifty movements) is for educational and contextual purposes only. It is not sourced from an authorized
              market data provider and is not intended for real-time analysis or trading use.
            </p>

            {expanded && (
              <>
                <p className="mb-2">This tool does not provide investment advice, stock tips, or financial recommendations.</p>
                <p className="mb-2">
                  All user inputs and insights are personal, subjective, and intended to support emotional clarity—not financial action.
                </p>
                <p className="mb-0">
                  Please consult a SEBI-registered financial advisor before making any investment decisions. Market Mindset is not responsible for any
                  financial loss or gain resulting from user decisions.
                </p>
              </>
            )}

            <div className="text-center mt-3">
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                style={{
                  padding: "0.15rem 0.75rem",
                  fontSize: "0.8rem",
                  whiteSpace: "nowrap",
                }}
              >
                {expanded ? "View Less" : "View More"}
              </button>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default Disclaimer;
