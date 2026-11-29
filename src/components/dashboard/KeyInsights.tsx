import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export interface InsightItem {
  pattern_type: "A" | "B" | "C" | "D" | "E";
  pattern_name: string;
  pattern_description: string;
}

interface KeyInsightsProps {
  insights: InsightItem[];
  loading: boolean;
  isButtonDisabled: boolean;
}

const TYPE_COLORS: Record<string, string> = {
  A: "#5C6BC0",
  B: "#26A69A",
  C: "#EF6C00",
  D: "#8E24AA",
  E: "#43A047",
};



const TYPE_LABELS: Record<string, string> = {
  A: "Trigger",
  B: "Disconnect",
  C: "Behavior",
  D: "Bias",
  E: "Growth",
};

const KeyInsights: React.FC<KeyInsightsProps> = ({ insights, loading, isButtonDisabled }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const navigate = useNavigate();

  const toggle = (i: number) => setExpandedIndex(prev => (prev === i ? null : i));

  return (
    <div className="key-insights">
      {/* Header */}
      <div className="d-flex align-items-center gap-2 mb-4" style={{ flexWrap: "wrap" }}>
        <h5
          className="mb-0"
          style={{ color: "#0D0F17", fontWeight: "700", fontSize: "clamp(1rem, 1.25vw, 1.25rem)" }}
        >
          Key Insights
        </h5>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "2px 10px",
            borderRadius: 20,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "#fff",
            fontSize: "0.68rem",
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            boxShadow: "0 2px 8px rgba(102,126,234,0.35)",
          }}
        >
          <svg width="10" height="10" viewBox="0 0 20 20" fill="currentColor" style={{ flexShrink: 0 }}>
            <path d="M10 1l2.39 4.84L18 6.91l-4 3.9.94 5.5L10 13.77l-4.94 2.54.94-5.5L2 6.91l5.61-.07L10 1z" />
          </svg>
          AI Generated
        </span>
      </div>

      {/* Loading skeleton */}
      {loading ? (
        <div className="d-flex flex-column gap-2">
          {[70, 55, 65].map((w, i) => (
            <div
              key={i}
              style={{
                height: 52,
                borderRadius: 12,
                background: "linear-gradient(90deg, #e8ecf7 25%, #f4f6fd 50%, #e8ecf7 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.4s infinite",
                width: `${w}%`,
              }}
            />
          ))}
          <style>{`@keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }`}</style>
        </div>

      ) : !insights || insights.length === 0 ? (
        <div
          className="d-flex flex-column align-items-center justify-content-center text-center"
          style={{ minHeight: "160px", gap: 16 }}
        >
          {/* Icon */}
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #667eea22 0%, #764ba222 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#667eea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>

          {/* Message */}
          <div>
            <p style={{ fontSize: "0.95rem", fontWeight: 600, color: "#1A1D2E", margin: "0 0 4px" }}>
              5 check-ins needed to unlock insights
            </p>
            <p style={{ fontSize: "0.82rem", color: "#6B7280", margin: 0, maxWidth: 260 }}>
              AI patterns are generated once you have at least 5 reflections on record.
            </p>
          </div>

          {/* CTA */}
          {isButtonDisabled ? (
            <button
              type="button"
              disabled
              className="start-reflection-button"
              style={{
                backgroundColor: "#F0F0F0",
                color: "rgba(13, 15, 23, 0.60)",
                cursor: "not-allowed",
              }}
            >
              <i className="bi-clipboard-check-fill me-1"></i> Check-In
            </button>
          ) : (
            <button
              type="button"
              className="start-reflection-button"
              onClick={() => navigate("/investor-reflection")}
            >
              <i className="bi-clipboard-check-fill me-1"></i> Check-In
            </button>
          )}
        </div>

      ) : (
        <div className="d-flex flex-column gap-2">
          {insights.map((insight, index) => {
            const color  = TYPE_COLORS[insight.pattern_type] ?? "#5C6BC0";
            const label  = TYPE_LABELS[insight.pattern_type] ?? "Insight";
            const isOpen = expandedIndex === index;

            return (
              <div
                key={index}
                style={{
                  borderRadius: 14,
                  border: `1px solid ${isOpen ? color + "66" : "rgba(0,0,0,0.07)"}`,
                  background: "#fff",
                  overflow: "hidden",
                  transition: "border-color 0.2s",
                  boxShadow: isOpen ? `0 4px 16px ${color}18` : "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                {/* Panel header — clickable */}
                <button
                  onClick={() => toggle(index)}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    padding: "14px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  {/* Type badge */}
                  <span
                    style={{
                      flexShrink: 0,
                      display: "inline-block",
                      padding: "2px 8px",
                      borderRadius: 20,
                      background: color + "20",
                      color: color,
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      minWidth: 58,
                      textAlign: "center",
                    }}
                  >
                    {label}
                  </span>

                  {/* Pattern name */}
                  <span
                    style={{
                      flex: 1,
                      fontSize: "1rem",
                      fontWeight: 600,
                      color: "#0D0F17",
                      lineHeight: 1.4,
                    }}
                  >
                    {insight.pattern_name}
                  </span>

                  {/* Chevron */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      flexShrink: 0,
                      transition: "transform 0.25s ease",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {/* Expandable description */}
                <div
                  style={{
                    maxHeight: isOpen ? 200 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.3s ease",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      padding: "0 16px 16px 16px",
                      fontSize: "0.88rem",
                      color: "#444",
                      lineHeight: 1.65,
                      borderTop: `1px solid ${color}22`,
                      paddingTop: 12,
                    }}
                  >
                    {insight.pattern_description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default KeyInsights;
