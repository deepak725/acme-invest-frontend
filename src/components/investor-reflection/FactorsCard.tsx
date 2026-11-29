// FactorsCard.tsx
import React from "react";
import { Card, Button } from "react-bootstrap";

interface FactorsCardProps {
  title: string;
  options: { value: string; id: string }[];
  selectedOptions: string[];
  onToggle: (option: string, id: string) => void;
  background: string; // New prop for custom background gradient
}

const FactorsCard: React.FC<FactorsCardProps> = ({ title, options, selectedOptions, onToggle, background }) => {
  return (
    <Card
      className="mb-4 p-2"
      style={{
        background: background, // Use the background prop here
        borderRadius: "1.875rem",
        border: "1px solid rgba(255, 255, 255, 0.5)",
      }}
    >
      <Card.Body>
        <h6 className="mb-3">{title}</h6>
        <div
          className="d-flex flex-wrap card-options-list"
          style={{
            gap: "0.625rem",
          }}
        >
          {options.map((option) => (
            <Button
              key={option.id}
              variant="link"
              onClick={() => onToggle(option.value, option.id)}
              className={`me-2 mb-2 card-option ${selectedOptions.includes(option.value) ? "buttonSelected" : "buttonNotSelected"}`}
            >
              {option.value}
            </Button>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

export default FactorsCard;
