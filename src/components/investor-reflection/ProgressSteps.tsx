import React from "react";

interface ProgressStepsProps {
  currentStep: number;
  totalSteps?: number;
}

const ProgressSteps: React.FC<ProgressStepsProps> = ({
  currentStep,
  totalSteps = 3,
}) => {
  return (
    <div className="d-flex align-items-center justify-content-start mb-4" style={{ marginTop: "-30px", paddingTop: "0" }}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <React.Fragment key={index}>
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{
              width: "40px",
              height: "40px",
              zIndex: 1,
              background:
                index + 1 < currentStep
                  ? "#2851CE"
                  : "rgba(255, 255, 255, 0.30)",
              border: index + 1 === currentStep ? "1px solid #2851CE" : "none",
            }}
          >
            {index + 1 < currentStep ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            ) : (
              <span
                style={{
                  color:
                    index + 1 === currentStep
                      ? "#2851CE"
                      : "rgba(13, 15, 23, 0.50)",
                  fontWeight: "bold",
                }}
              >
                {index + 1}
              </span>
            )}
          </div>

          {index < totalSteps - 1 && (
            <div
              className="mx-2"
              style={{
                background: index + 1 < currentStep ? "#2851CE" : "#D9D9D9",
                height: "0.125rem",
                width: "2.5rem",
              }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default ProgressSteps;
