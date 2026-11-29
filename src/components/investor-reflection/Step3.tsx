import React, { } from "react";
import { Card, Button, Spinner } from "react-bootstrap";
import ProgressSteps from "./ProgressSteps";
import { useUser } from "../../context/useUser";
import { useMarketMindsetRecord } from "../../context/useMarketMindsetRecord";
import { endpoints } from "../../utils/endpoints";
import useRestApi from "../../utils/hooks/useRestAPIHook";
import Skeleton from "react-loading-skeleton";
import { InvestorInfluencingFactor } from "./Step2";
import ScrollToTop from "../common/ScrollToTop";

interface ActionImpulseOptionInterface {
  key: string;
  label: string;
}

interface Step3Props {
  onNext: (data: any) => void;
  previousData: InvestorInfluencingFactor;
  handlePrevStep: () => void;
  actionImpulseQuestion: string;
  actionImpulseOptions: ActionImpulseOptionInterface[];
  actionImpulseDocumentId: string;
  toggleOption: (option: string) => void;
  selectedOption: string;
  step3loading: boolean;
}

export interface step3Data {
  action_impulse_master_id: string;
  action_impulse: string;
  investor_id: number;
  investor_market_mindset_record_id: string;
  email: string;
  // Used in Review.tsx UI to show user-friendly text
  action_impulse_question?: string;
  action_impulse_label?: string;
}

const Step3: React.FC<Step3Props> = ({
  onNext,
  handlePrevStep,
  actionImpulseQuestion,
  actionImpulseOptions,
  toggleOption,
  selectedOption,
  actionImpulseDocumentId,
  step3loading
}) => {
  const { user } = useUser();
  const { marketMindset } = useMarketMindsetRecord();
  const { makeApiCall, loading: apiCalling } = useRestApi();

  const nextStep = async () => {
    // Find the human-readable label for the selected option key
    const selectedLabel = actionImpulseOptions.find(opt => opt.key === selectedOption)?.label || selectedOption;

    const payload: step3Data = {
      action_impulse_master_id: actionImpulseDocumentId,
      action_impulse: selectedOption,
      investor_id: user.id,
      investor_market_mindset_record_id: marketMindset.id,
      email: user.email,
      action_impulse_question: actionImpulseQuestion,
      action_impulse_label: selectedLabel,
    };

    const token = localStorage.getItem('jwt');
    if (token) {
      try {
        const res = await makeApiCall(
          endpoints.saveStep3Data,
          payload, // match step 1 and step 2 by calling without raw `data` wrapping
          { Authorization: `Bearer ${token}` }
        );
        console.log("saveActionImpulse success:", res);
        onNext(payload);
      } catch (err) {
        console.log("error", err);
      }
    }
  }

  return (
    <>
      <ScrollToTop />
      <ProgressSteps currentStep={3} />
      <hr
        style={{
          border: "none",
          height: "1px",
          backgroundColor: "rgba(13, 15, 23, 0.20)",
        }}
        className="my-4"
      />
      <div className="steps step3-container">
        <h3 className="question-title" style={{ marginTop: "1.75rem", marginBottom: "1.5rem" }}>
          {step3loading ? <Skeleton height={40} borderRadius={10} /> : "Action Impulse"}
        </h3>

        <Card
          className="decision-card mb-4 p-2"
          style={{
            background: "linear-gradient(90deg, rgba(52, 148, 230, 0.30) 0%, rgba(236, 110, 173, 0.30) 100%)",
            borderRadius: "1.875rem",
            border: "1px solid rgba(255, 255, 255, 0.5)",
          }}
        >
          <Card.Body>
            <Card.Title className="mb-4" style={{ color: "#0D0F17", fontWeight: 600 }}>
              {step3loading ? <Skeleton height={25} /> : actionImpulseQuestion}
            </Card.Title>
            <div className="d-flex flex-column gap-2">
              {step3loading ? (
                <Skeleton count={3} height={50} />
              ) : (
                actionImpulseOptions?.length > 0 &&
                actionImpulseOptions?.map((option) => (
                  <Card
                    key={option.key}
                    onClick={() => toggleOption(option.key)}
                    style={{
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      borderRadius: "0.625rem",
                      border: selectedOption === option.key ? "2px solid #0B32AC" : "2px solid rgba(255, 255, 255, 0.50)",
                      background: selectedOption === option.key ? "#DEE5FF" : "rgba(255, 255, 255, 0.30)",
                    }}
                  >
                    <Card.Body className="p-3 d-flex align-items-center gap-2">
                      <div
                        className={`rounded-circle border ${selectedOption === option.key ? "border-primary" : "border-secondary"}`}
                        style={{ width: "20px", height: "20px", padding: "4px" }}
                      >
                        {selectedOption === option.key && (
                          <div className="rounded-circle w-100 h-100" style={{ background: "#2851CE" }}></div>
                        )}
                      </div>
                      <span className="text-dark">{option.label}</span>
                    </Card.Body>
                  </Card>
                ))
              )}
            </div>
          </Card.Body>
        </Card>

        <div className="d-flex justify-content-between">
          <Button className="reflection-nav-previous-button" onClick={handlePrevStep}>
            Go Back to Step 2
          </Button>
          {selectedOption && (
            <Button disabled={apiCalling} className="reflection-nav-button px-4" onClick={nextStep}>
              {apiCalling ? (
                <>
                  <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Loading...
                </>
              ) : (
                "Complete"
              )}
            </Button>
          )}
        </div>
      </div>
    </>
  );
};

export default Step3;
