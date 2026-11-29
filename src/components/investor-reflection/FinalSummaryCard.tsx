import React from "react";

interface FinalSummaryCardProps {
  stepNumber: number;
  mood?: string;
  emotionCheck?: string;
  otherThoughts?: string;
  marketFactors?: string;
  personalCircumstances?: string;
  internalFactors?: string;
  step3Ques?: string;
  step3Ans?:string;
}

const FinalSummaryCard: React.FC<FinalSummaryCardProps> = ({
  stepNumber,
  mood,
  emotionCheck,
  otherThoughts,
  marketFactors,
  personalCircumstances,
  internalFactors,
  step3Ans,
  step3Ques
}) => {
  return (
    <div className="position-relative mb-4" style={{ paddingLeft: "2rem" }}>
      {/* Timeline line */}
      {stepNumber < 3 && (
        <div
          className="position-absolute"
          style={{
            left: "11.5px",
            top: "24px",
            bottom: "-1.8rem",
            borderLeft: "1px dashed rgba(0, 0, 0, 0.40)",
            zIndex: 0,
          }}
        ></div>
      )}

      {/* Step circle */}
      <div
        className="position-absolute d-flex align-items-center justify-content-center rounded-circle bg-primary text-white"
        style={{
          width: "24px",
          height: "24px",
          fontSize: "0.8rem",
          left: "0",
          top: "0",
          marginTop: "4px",
        }}
      ></div>

      {/* Step content */}
      <div className="pt-1">
        <h6 className="mb-3 fw-bold" style={{ color: "#2851CE" }}>
          Step {stepNumber}
        </h6>

        {mood && (
          <p className="mb-1 fs-6">
            <span className="fw-bold">Mood:</span> {mood}
          </p>
        )}

        {emotionCheck && (
          <p className="mb-1 fs-6">
            <span className="fw-bold">Emotion check:</span> {emotionCheck} {otherThoughts}
          </p>
        )}

        {marketFactors && marketFactors.length > 0 && (
          <p className="mb-1 fs-6">
            <span className="fw-bold">External Factors:</span> {marketFactors}
          </p>
        )}

        {personalCircumstances && personalCircumstances.length>0 && (
          <p className="mb-1 fs-6">
            <span className="fw-bold">Personal Circumstances:</span> {personalCircumstances}
          </p>
        )}

        {internalFactors && internalFactors.length > 0 && (
          <p className="mb-1 fs-6">
            <span className="fw-bold">Thinking Pattern Today:</span> {internalFactors}
          </p>
        )}

        {step3Ques  && (
          <p className="mb-1 fs-6">
            <span className="fw-bold">{step3Ques}</span> {step3Ans}
          </p>
        )}
      </div>
    </div>
  );
};

export default FinalSummaryCard;
