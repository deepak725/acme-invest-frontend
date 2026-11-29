import React from "react";
import { Card } from "react-bootstrap";
import { Stars } from "react-bootstrap-icons";
import Skeleton from "react-loading-skeleton";

interface MarketClimateCardProps {
  climateText: string | null;
  loading: boolean;
}

const MarketClimateCard: React.FC<MarketClimateCardProps> = ({ climateText, loading }) => {
  if (loading) {
    return (
      <Card
        className="mb-4 border-0 shadow-sm"
        style={{
          borderRadius: "1.25rem",
          background: "#ffffff",
          border: "1px solid rgba(138, 92, 246, 0.15)",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.05)",
        }}
      >
        <div
          style={{
            background: "rgba(138, 92, 246, 0.04)",
            padding: "0.75rem 1.25rem",
            borderBottom: "1px solid rgba(138, 92, 246, 0.08)",
            borderRadius: "1.25rem 1.25rem 0 0",
          }}
        >
          <Skeleton height={16} width="35%" />
        </div>
        <Card.Body className="p-4">
          <Skeleton count={3} height={14} className="mb-1" />
        </Card.Body>
      </Card>
    );
  }

  if (!climateText) return null;

  return (
    <Card
      className="mb-4 shadow-sm overflow-hidden"
      style={{
        borderRadius: "1.25rem",
        background: "#ffffff",
        border: "1px solid rgba(138, 92, 246, 0.15)",
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "rgba(138, 92, 246, 0.04)",
          padding: "0.75rem 1.25rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(138, 92, 246, 0.08)",
        }}
      >
        <h6 className="mb-0 fw-semibold" style={{ color: "#4B3FA0", fontSize: "0.85rem", letterSpacing: "0.01em" }}>
          Before You Check In
        </h6>
        <span
          className="d-flex align-items-center gap-1 px-2 py-1"
          style={{
            borderRadius: "8px",
            fontSize: "0.7rem",
            color: "#6B46C1",
            background: "rgba(255, 255, 255, 0.70)",
            border: "1px solid rgba(107, 70, 193, 0.20)",
            fontWeight: 600,
          }}
        >
          <Stars size={12} /> AI Generated
        </span>
      </div>

      {/* Body */}
      <Card.Body className="p-4">
        <p
          style={{
            fontSize: "0.95rem",
            lineHeight: "1.7",
            color: "#374151",
            margin: 0,
            fontStyle: "italic",
          }}
        >
          {climateText}
        </p>
      </Card.Body>
    </Card>
  );
};

export default MarketClimateCard;
