import React from "react";
import { Card } from "react-bootstrap";

interface SummaryCardProps {
  stepNumber: number;
  mood: "Comfortable" | "Neutral" | "Uncomfortable" | "N/A";
  dominantFeeling: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  stepNumber,
  mood,
  dominantFeeling,
}) => {
  return (
    <Card
      className="summary-card pb-3 mb-4 bg-transparent rounded-0"
      style={{
        borderTop: "none",
        borderLeft: "none",
        borderRight: "none",
        borderBottom: "1px solid rgba(13, 15, 23, 0.20)",
      }}
    >
      <Card.Body className="px-0">
        <h5 className="mb-1">Step {stepNumber}</h5>
        <p className="mb-0">
          <strong>Mood:</strong> {mood}
        </p>
        <p>
          <strong>Emotional Check:</strong> {dominantFeeling}
        </p>
      </Card.Body>
    </Card>
  );
};

export default SummaryCard;
