// Step2.tsx
import React, { useState } from "react";
import { Button, Spinner } from "react-bootstrap";
// import SummaryCard from "./SummaryCard";
import FactorsCard from "./FactorsCard";
import ProgressSteps from "./ProgressSteps";
import { useUser } from "../../context/useUser";
import { useMarketMindsetRecord } from "../../context/useMarketMindsetRecord";
import useRestApi from "../../utils/hooks/useRestAPIHook";
import { endpoints } from "../../utils/endpoints";
import { InvestorSentimentData } from "./Step1";
import ScrollToTop from "../common/ScrollToTop";

export interface sentimentObj {
  sentiment_value: number;
  sentiment_name: string;
  category: string;
  documentId: string;
  sentiment_emoji: string;
  sentiment_label: string;
  sentiment_bg_color_class: string;
  sentiment_state: string;
  market_state: string;
  sentiment_color_class: string;
}

export interface factorObj {
  factor_category: string;
  factors: { documentId: string; factor_value: string }[];
}
export interface Step2ResponseData {
  data: {
    factor_categories: factorObj[];
    selected_mappings: {
      documentId: string;
      factor_category: "Market_External Triggers" | "Personal Circumstances" | "Behavioral Patterns";
      factor_value: string;
    }[];
    step2_completed: boolean;
    other_factors: string;
  };
}

interface Step2Props {
  onNext: (data: any) => void;
  previousData: InvestorSentimentData;
  handlePrevStep: () => void;
  toggleExternalFactor: (factor: string, id: string) => void;
  togglePersonalCircumstance: (circumstance: string, id: string) => void;
  toggleThinkingPatternToday: (factor: string, id: string) => void;
  selectedExternalFactors: string[];
  selectedPersonalCircumstances: string[];
  selectedThinkingPatternToday: string[];
  externalFactors: { value: string; id: string }[];
  personalCircumstances: { value: string; id: string }[];
  thinkingPatternToday: { value: string; id: string }[];
  loading: boolean;
  selectedStep2OptionsId: string[];
  otherFactors: string;
  selectedEmotionCategory: string;
}

export interface InvestorInfluencingFactor {
  email: string;
  investor_influencing_factors_id: string[];
  investor_id: number;
  investor_market_mindset_record_id: string;
  other_factors: string;
  investor_emotion_category: string;
  selectedExternalFactors: string[];
  selectedPersonalCircumstances: string[];
  selectedThinkingPatternToday: string[];
}

const Step2: React.FC<Step2Props> = ({
  onNext,
  handlePrevStep,
  toggleExternalFactor,
  togglePersonalCircumstance,
  toggleThinkingPatternToday,
  selectedExternalFactors,
  selectedThinkingPatternToday,
  selectedPersonalCircumstances,
  externalFactors,
  personalCircumstances,
  thinkingPatternToday,
  loading,
  selectedStep2OptionsId,
  otherFactors,
  selectedEmotionCategory,
}) => {
  const [additionalThoughts, setAdditionalThoughts] = useState<string>(otherFactors);
  const [error, setError] = useState<string | null>(null);

  const handleThoughtsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= 280) {
      setAdditionalThoughts(value);
    }
  };

  const { user } = useUser();
  const { marketMindset } = useMarketMindsetRecord();
  const { makeApiCall, loading: apiCalling } = useRestApi();

  const handleNextClick = async () => {
    if (selectedExternalFactors.length === 0 && selectedPersonalCircumstances.length === 0 && selectedThinkingPatternToday.length === 0) {
      setError("Please select at least one influencing factor.");
      return;
    }
    setError(null);
    const data: InvestorInfluencingFactor = {
      investor_id: user.id,
      investor_market_mindset_record_id: marketMindset.id,
      investor_influencing_factors_id: selectedStep2OptionsId,
      email: user.email,
      other_factors: additionalThoughts,
      investor_emotion_category: selectedEmotionCategory,
      selectedExternalFactors: selectedExternalFactors,
      selectedPersonalCircumstances: selectedPersonalCircumstances,
      selectedThinkingPatternToday: selectedThinkingPatternToday,
    };
    console.log("data", data);
    const token = localStorage.getItem("jwt");
    if (token) {
      try {
        const res = await makeApiCall(endpoints.saveStep2Data, data, {
          Authorization: `Bearer ${token}`,
        });
        console.log("step 2 success:", res);
        onNext(data);
      } catch (err) {
        console.log("error", err);
      }
    }
  };

  return (
    <>
    <ScrollToTop/>
      <ProgressSteps currentStep={2} />
      <div className="steps step2-container">
        {/* <SummaryCard
        stepNumber={1}
        mood={previousData.mood}
        dominantFeeling={previousData.dominantFeeling}
      /> */}

        <h3 className="question-title">Influencing Factors</h3>
        <h5 className="question mb-4">What's shaping your market view?</h5>
        <hr
          style={{
            border: "none",
            height: "1px",
            backgroundColor: "rgba(13, 15, 23, 0.20)",
          }}
          className="my-4"
        />
        <h3 className="fw-700" style={{ fontSize: "1.3rem", marginBottom: "0.8rem" }}>
          What factors are influencing your thinking right now?
        </h3>
        <h5 className="question mb-4">(Choose up to 2 from each category)</h5>

        {/* External Factors Card with custom gradient */}
        {externalFactors.length > 0 ? (
          <FactorsCard
            title="External Factors:"
            options={externalFactors}
            selectedOptions={selectedExternalFactors}
            onToggle={toggleExternalFactor}
            background="linear-gradient(90deg, rgba(52, 148, 230, 0.30) 0%, rgba(236, 110, 173, 0.30) 100%)"
          />
        ) : (
          <></>
        )}

        {/* Personal Circumstances Card with different custom gradient */}
        {personalCircumstances.length > 0 ? (
          <FactorsCard
            title="Personal Circumstances:"
            options={personalCircumstances}
            selectedOptions={selectedPersonalCircumstances}
            onToggle={togglePersonalCircumstance}
            background="linear-gradient(90deg, rgba(103, 178, 111, 0.30) 0%, rgba(76, 162, 205, 0.30) 100%)"
          />
        ) : (
          <></>
        )}

        {thinkingPatternToday.length > 0 ? (
          <FactorsCard
            title="Thinking Pattern Today:"
            options={thinkingPatternToday}
            selectedOptions={selectedThinkingPatternToday}
            onToggle={toggleThinkingPatternToday}
            background="linear-gradient(90deg, rgba(78, 205, 196, 0.30) 0%, rgba(250, 255, 209, 0.30) 100%)"
          />
        ) : (
          <></>
        )}

        {/* Other factors Section */}
        <div className="mt-4 mb-4">
          <div className="d-flex align-items-baseline gap-2">
            <h3 className="fw-700 mb-2 mt-2" style={{ color: "rgba(13, 15, 23, 0.50)", fontSize: "1.1rem" }}>
              Other factors
            </h3>
          </div>
          <div
            style={{
              borderRadius: "0.625rem",
              border: "1px solid rgba(255, 255, 255, 0.50)",
              background: "rgba(255, 255, 255, 0.30)",
              padding: "1rem",
              maxWidth: "45rem",
            }}
          >
            <textarea
              className="form-control-text-area"
              value={additionalThoughts}
              onChange={handleThoughtsChange}
              placeholder="Your input here"
              rows={1}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                boxShadow: "none",
                resize: "vertical",
              }}
              maxLength={280}
            />
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {/* Navigation buttons */}
        <div className="d-flex justify-content-between gap-3">
          <Button className="reflection-nav-previous-button px-4" onClick={handlePrevStep}>
            Go Back to Step 1
          </Button>
          <Button disabled={loading || apiCalling} className="reflection-nav-button px-4" onClick={handleNextClick}>
            {loading || apiCalling ? (
              <>
                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Loading...
              </>
            ) : (
              "Continue to Step 3"
            )}
          </Button>
        </div>
      </div>
    </>
  );
};

export default Step2;
