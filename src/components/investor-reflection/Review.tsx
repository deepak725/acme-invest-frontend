import React, { useEffect, useRef, useState } from "react";
import { Card, Button, Row, Col, Spinner } from "react-bootstrap";
import { HandThumbsUp, HandThumbsUpFill, HandThumbsDown, HandThumbsDownFill, Stars } from "react-bootstrap-icons";
import axios from "axios";
import FinalSummaryCard from "./FinalSummaryCard";
import { useUser } from "../../context/useUser";
import { useMarketMindsetRecord } from "../../context/useMarketMindsetRecord";
import useRestApi from "../../utils/hooks/useRestAPIHook";
import { endpoints } from "../../utils/endpoints";
import ProgressSteps from "./ProgressSteps";
import { InvestorSentimentData } from "./Step1";
import { InvestorInfluencingFactor } from "./Step2";
import { step3Data } from "./Step3";
import { EducationCourse } from "../../pages/InvestorReflection";
import { getFormattedDate } from "../../utils/datesFunctions";

import Skeleton from "react-loading-skeleton";

interface ReviewProps {
  onSubmit: (finalData: EducationCourse) => void;
  previousData: {
    step1: InvestorSentimentData;
    step2: InvestorInfluencingFactor;
    step3: step3Data;
  };
  handlePrevStep: () => void;
}

interface submitReflectionInterface {
  isSucess: boolean;
  education_course: {
    url: string,
    imgAlt: string,
    slug: string,
    title: string,
    description: string,
    read_minutes: number,
  }[]
}

export interface SpotlightItem {
  type: "history" | "bias" | "strength" | "question";
  title: string;
  body: string;
  highlight: string | null;
}

const Review: React.FC<ReviewProps> = ({ onSubmit, previousData, handlePrevStep }) => {
  const [notes, setNotes] = useState<string>("");
  const { user } = useUser();
  const { marketMindset } = useMarketMindsetRecord();
  const { makeApiCall, loading: apiCalling } = useRestApi();
  const { makeApiCall: makeReflectionCall } = useRestApi();

  const [reflectionData, setReflectionData] = useState<{ spotlights: SpotlightItem[] } | null>(null);
  const [reflectionId, setReflectionId] = useState<string | null>(null);
  const [reflectionReady, setReflectionReady] = useState<boolean>(false);
  const [feedbackRating, setFeedbackRating] = useState<"like" | "dislike" | null>(null);

  // Fetch behavioral reflection on mount
  const hasFetchedReflection = useRef(false);
  useEffect(() => {
    if (hasFetchedReflection.current) return;
    hasFetchedReflection.current = true;
    const fetchReflection = async () => {
      const token = localStorage.getItem("jwt");
      if (!token) {
        setReflectionReady(true);
        return;
      }

      try {
        const payload = {
          investorMarketMindsetRecordId: (marketMindset as any).documentId || marketMindset.id,
          investorId: user.id,
        };

        const res = await makeReflectionCall(endpoints.generateReflection, payload, {
          Authorization: `Bearer ${token}`,
        });

        if (res?.data) {
          setReflectionData(res.data.reflection);
          setReflectionId(res.data.documentId);
        }
      } catch (err) {
        console.error("Failed to generate reflection:", err);
      } finally {
        setReflectionReady(true);
      }
    };

    fetchReflection();
  }, []);

  const handleFeedback = async (rating: "like" | "dislike") => {
    // Toggle off if same rating clicked again
    const newRating = feedbackRating === rating ? null : rating;
    setFeedbackRating(newRating);

    if (!reflectionId || !newRating) return;

    const token = localStorage.getItem("jwt");
    if (token) {
      try {
        await axios.put(
          `${endpoints.submitReflectionFeedback}/${reflectionId}/feedback`,
          { data: { rating: newRating } },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        console.error("Failed to submit feedback:", err);
      }
    }
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem("jwt");
    if (token) {
      try {
        const data = {
          investor_market_mindset_record_id: marketMindset.id,
          notes: notes,
          investor_id: user.id,
        };
        const res: submitReflectionInterface = await makeApiCall(endpoints.submitReflection, data, {
          Authorization: `Bearer ${token}`,
        });
        console.log("final success:", res);

        if (res.education_course && res.education_course.length > 0) {
          const randomIndex = Math.floor(Math.random() * res.education_course.length);
          const selectedCourse = res.education_course[randomIndex];

          const finalData: EducationCourse = {
            slug: selectedCourse.slug,
            url: selectedCourse.url,
            title: selectedCourse.title,
            read_minutes: selectedCourse.read_minutes,
            imgAlt: selectedCourse.imgAlt,
          };
          onSubmit(finalData);
        } else {
          onSubmit({
            url: '/images/placeholder.svg',
            imgAlt: 'Recency Bias',
            slug: 'library/overcoming-bias/recency-bias-in-investing',
            title: 'Recency Bias: Why We Overweight Recent Trends in Investing',
            read_minutes: 6,
          });
        }

      } catch (err) {
        console.error(err);
      }
    }
  };

  const maxCharacters = 280;

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    if (text.length <= maxCharacters) {
      setNotes(text);
    }
  };

  useEffect(() => {
    console.log("previousData", previousData);
  }, []);

  return (
    <div className="steps review-container">
      <Row>
        <Col xs={12} lg={6} xxl={6}>
          {/* Progress Steps */}
          <ProgressSteps currentStep={4} />

          <h3 className="fw-normal fs-4 pt-2 pb-3" style={{ color: "rgba(13, 15, 23, 0.50)" }}>
            Market Mindset Review
          </h3>
          <h3 className="question-title mb-4">Final Thoughts</h3>
          <hr
            style={{
              border: "none",
              height: "2px",
              backgroundColor: "rgba(13, 15, 23, 0.20)",
            }}
            className="my-4"
          />

          {/* AI Behavioral Spotlight Card */}
          <div className="mb-4">
            {!reflectionReady ? (
              <Card
                className="border-0 shadow-sm"
                style={{
                  borderRadius: "1.25rem",
                  background: "linear-gradient(111deg, rgba(255, 245, 215, 0.30) 0%, rgba(155, 180, 255, 0.30) 100%)",
                }}
              >
                <Card.Body className="p-4">
                  <Skeleton height={20} width="60%" className="mb-3" />
                  <Skeleton count={2} height={16} />
                </Card.Body>
              </Card>
            ) : reflectionData ? (
              <Card
                className="border-0 shadow-sm"
                style={{
                  borderRadius: "1.25rem",
                  background: "linear-gradient(111deg, rgba(255, 245, 215, 0.30) 0%, rgba(155, 180, 255, 0.30) 100%)",
                  border: "1px solid #FFF",
                  boxShadow: "0px 0px 50px -20px rgba(255, 255, 255, 0.50)",
                }}
              >
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="mb-0 fw-bold" style={{ color: "#2D3748", fontSize: "1.1rem" }}>
                      Your Behavioral Spotlight
                    </h5>
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="d-flex align-items-center gap-1 px-2 py-1"
                        style={{
                          borderRadius: "8px",
                          fontSize: "0.7rem",
                          color: "#6B46C1",
                          background: "rgba(255, 255, 255, 0.7)",
                          border: "1px solid rgba(107, 70, 193, 0.2)",
                          fontWeight: 600,
                        }}
                      >
                        <Stars size={12} /> AI Generated
                      </span>
                    </div>
                  </div>
                  <div className="d-flex flex-column gap-3 mb-4">
                    {reflectionData?.spotlights?.map((spotlight, idx) => (
                      <div 
                        key={idx} 
                        className="p-3 shadow-sm" 
                        style={{ 
                          background: "rgba(255, 255, 255, 0.6)", 
                          borderRadius: "1rem", 
                          border: "1px solid rgba(255, 255, 255, 0.9)" 
                        }}
                      >
                        <h6 className="fw-bold mb-2 d-flex align-items-center gap-2" style={{ color: "#2851CE", fontSize: "0.95rem" }}>
                          {spotlight.title}
                          {spotlight.highlight && (
                            <span 
                              className="px-2 py-1 rounded" 
                              style={{ 
                                backgroundColor: "#E9D8FD", 
                                color: "#553C9A", 
                                fontSize: "0.7rem", 
                                fontWeight: 700 
                              }}
                            >
                              {spotlight.highlight}
                            </span>
                          )}
                        </h6>
                        <p className="mb-0" style={{ fontSize: "0.95rem", lineHeight: "1.55", color: "#4A5568" }}>
                          {spotlight.body}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span style={{ fontSize: "0.8rem", color: "rgba(0,0,0,0.4)" }}>Was this helpful?</span>
                    <button
                      onClick={() => handleFeedback("like")}
                      className="btn btn-sm p-1 d-flex align-items-center"
                      style={{ background: "none", border: "none", cursor: "pointer", color: feedbackRating === "like" ? "#38a169" : "#555", transition: "color 0.2s" }}
                      title="Helpful"
                    >
                      {feedbackRating === "like" ? <HandThumbsUpFill size={20} /> : <HandThumbsUp size={20} />}
                    </button>
                    <button
                      onClick={() => handleFeedback("dislike")}
                      className="btn btn-sm p-1 d-flex align-items-center"
                      style={{ background: "none", border: "none", cursor: "pointer", color: feedbackRating === "dislike" ? "#e53e3e" : "#555", transition: "color 0.2s" }}
                      title="Not helpful"
                    >
                      {feedbackRating === "dislike" ? <HandThumbsDownFill size={20} /> : <HandThumbsDown size={20} />}
                    </button>
                  </div>
                </Card.Body>
              </Card>
            ) : null}
          </div>

          {/* Summary Card — mobile only (before Add Notes) */}
          <div className="d-lg-none mb-4">
            <Card
              className="shadow-sm rounded-4"
              style={{
                borderRadius: "1.25rem",
                border: "1px solid #FFF",
                background: "linear-gradient(111deg, rgba(255, 245, 215, 0.30) 0%, rgba(155, 180, 255, 0.30) 100%)",
                boxShadow: "0px 0px 50px -20px rgba(255, 255, 255, 0.50)",
              }}
            >
              <Card.Body className="p-4 pb-0">
                <h4 className="fw-bold mb-2" style={{ color: "#2851CE" }}>Summary</h4>
                <p className="mb-2" style={{ fontSize: "1.05rem" }}>Date: {getFormattedDate(new Date())}</p>
                <hr className="text-muted opacity-25" />
                <FinalSummaryCard stepNumber={1} mood={previousData.step1.mood} emotionCheck={previousData.step1.emotions.join(', ')} />
                <FinalSummaryCard stepNumber={2} marketFactors={previousData.step2.selectedExternalFactors.join(', ')} personalCircumstances={previousData.step2.selectedPersonalCircumstances.join(', ')} internalFactors={previousData.step2.selectedThinkingPatternToday.join(', ')} />
                <FinalSummaryCard stepNumber={3} step3Ques={previousData.step3.action_impulse_question || "What are you thinking of doing?"} step3Ans={previousData.step3.action_impulse_label || previousData.step3.action_impulse} />
              </Card.Body>
            </Card>
          </div>

          {/* Add Notes Section */}
          <div className="mt-4 mb-4">
            <div className="d-flex align-items-baseline gap-2">
              <h3 className="fw-700 mb-2 mt-2" style={{ color: "rgba(13, 15, 23, 0.50)", fontSize: "1.1rem" }}>
                Add Notes
              </h3>
              <span className="" style={{ color: "rgba(13, 15, 23, 0.50)", fontSize: "0.95rem" }}>
                (Max. 280 characters)
              </span>
            </div>
            <div
              style={{
                borderRadius: "0.625rem",
                border: "1px solid rgba(255, 255, 255, 0.50)",
                background: "rgba(255, 255, 255, 0.30)",
                padding: "1rem",
              }}
            >
              <textarea
                className="form-control-text-area"
                value={notes}
                onChange={handleNotesChange}
                placeholder="Your investing mindset is constantly evolving. Use this space to capture anything on your mind today."
                rows={3}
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

          <div className="d-flex mt-4">
            <Button onClick={handlePrevStep} className="reflection-nav-previous-button flex-fill me-4">
              Previous
            </Button>

            <Button disabled={apiCalling || !reflectionReady} className="reflection-nav-button flex-fill" onClick={handleSubmit}>
              {apiCalling ? (
                <>
                  <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Loading...
                </>
              ) : !reflectionReady ? (
                <>
                  <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Generating insight...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        </Col>
        <Col lg={1} xxl={2} className="d-none d-lg-block" />
        {/* Summary Card — desktop only (right column) */}
        <Col xs={12} lg={5} xxl={4} className="d-none d-lg-block">
          <Card
            className="shadow-sm mt-lg-0 mt-4 rounded-4"
            style={{
              borderRadius: "1.25rem",
              border: "1px solid #FFF",
              background: "linear-gradient(111deg, rgba(255, 245, 215, 0.30) 0%, rgba(155, 180, 255, 0.30) 100%)",
              boxShadow: "0px 0px 50px -20px rgba(255, 255, 255, 0.50)",
            }}
          >
            <Card.Body className="p-4 pb-0">
              <h4 className="fw-bold mb-2" style={{ color: "#2851CE" }}>
                Summary
              </h4>
              <p className="mb-2" style={{ fontSize: "1.05rem" }}>Date: {getFormattedDate(new Date())}</p>
              <hr className="text-muted opacity-25" />

              <FinalSummaryCard stepNumber={1} mood={previousData.step1.mood} emotionCheck={previousData.step1.emotions.join(', ')} />

              <FinalSummaryCard
                stepNumber={2}
                marketFactors={previousData.step2.selectedExternalFactors.join(', ')}
                personalCircumstances={previousData.step2.selectedPersonalCircumstances.join(', ')}
                internalFactors={previousData.step2.selectedThinkingPatternToday.join(', ')}
              />

              <FinalSummaryCard stepNumber={3} step3Ques={previousData.step3.action_impulse_question || "What are you thinking of doing?"} step3Ans={previousData.step3.action_impulse_label || previousData.step3.action_impulse} />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Review;
