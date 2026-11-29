import React, { useState } from "react";
import { Modal, Button, Row, Col } from "react-bootstrap";
import useRestApi from "../../utils/hooks/useRestAPIHook";
import { endpoints } from "../../utils/endpoints";
import { useUser } from "../../context/useUser";

// TypeScript interfaces
interface TabOption {
  id: string;
  label: string;
}

interface BaseQuestion {
  id: string;
  text: string;
  type: "buttons" | "slider";
}

interface ButtonQuestion extends BaseQuestion {
  type: "buttons";
  options: {
    id: string;
    label: string;
  }[];
}

interface SliderQuestion extends BaseQuestion {
  type: "slider";
  min: number;
  max: number;
  labels: string[];
}

type Question = ButtonQuestion | SliderQuestion;

interface InvestorProfileModalProps {
  show: boolean;
  onHide: () => void;
}

const InvestorProfileModal: React.FC<InvestorProfileModalProps> = ({ show, onHide }) => {
  // Define tabs
  const tabs: TabOption[] = [
    { id: "market_emotions", label: "Market Emotions" },
    { id: "decision_triggers", label: "Decision Triggers" },
    { id: "behavioural_patterns", label: "Behavioural Patterns" },
    { id: "reflection", label: "Checkin Habit" },
  ];

  interface MoodOption {
    emoji: string;
    label: string;
    value: number;
  }

  // Mood options for the slider
  const moodOptions: MoodOption[] = [
    {
      "emoji": "😱",
      "label": "Panic",
      "value": 0
    },
    {
      "emoji": "😵",
      "label": "Act impulsively",
      "value": 1
    },
    {
      "emoji": "😨",
      "label": "Feel Anxious",
      "value": 2
    },
    {
      "emoji": "😰",
      "label": "Start doubting",
      "value": 3
    },
    {
      "emoji": "😟",
      "label": "Slightly uneasy",
      "value": 4
    },
    {
      "emoji": "😐",
      "label": "Calm but alert",
      "value": 5
    },
    {
      "emoji": "😌",
      "label": "Unaffected",
      "value": 6
    }
  ]

  // Define questions for each tab
  const questions: Record<string, Question> = {
    market_emotions: {
      id: "mood-question",
      text: "How much do market movements typically affect your mood?",
      type: "slider",
      min: 0,
      max: 4,
      labels: ["Not at all", "Uncomfortable", "Neutral", "Comfortable", "Very Comfortable"],
    },
    decision_triggers: {
      id: "idecision_triggers",
      text: "What most influences your investment decisions?",
      type: "buttons",
      options: [
        { id: "fomo", label: "Fear of missing out (FOMO)" },
        { id: "fear_of_loss", label: "Fear of losses" },
        { id: "trending_stocks", label: "Recent market trends" },
        { id: "social_validations", label: "Social validation" },
        { id: "own_research", label: "My own research" },
      ],
    },
    behavioural_patterns: {
      id: "behavioural_patterns",
      text: "What’s the biggest challenge in your investment behavior?",
      type: "buttons",
      options: [
        { id: "overcoming-bias", label: "I buy into hype & regret later" },
        { id: "understanding-markets", label: "I’m unsure when to buy/sell" },
        { id: "managing-emotions", label: "I repeat emotional mistakes" },
        { id: "investor-mindset", label: "I can't stick to my plan" },
      ],
    },
    reflection: {
      id: "reflection-question",
      text: "How Often Would You Like Behavioral Check-in?",
      type: "buttons",
      options: [
        { id: "daily", label: "Daily" },
        { id: "weekly", label: "Weekly" },
      ],
    },
  };

  // State management
  const [activeTab, setActiveTab] = useState<string>("market_emotions");
  const [answers, setAnswers] = useState<Record<string, any>>({
    market_emotions: 2, // Default to Neutral
    decision_triggers: null,
    reflection: null,
  });

  const { makeApiCall } = useRestApi();
  const { updateUser,user } = useUser();

  const[loading,setLoading] = useState(false);
  // Handle button selection
  const handleButtonSelect = (optionId: string) => {
    setAnswers({
      ...answers,
      [activeTab]: optionId,
    });
  };

  // Handle slider change
  const handleSliderChange = (value: number) => {
    setAnswers({
      ...answers,
      [activeTab]: value,
    });
  };

  // Navigation handlers
  const handlePrev = () => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabs[currentIndex - 1].id);
    }
  };

  // Function to submit data to API
  const submitData = async () => {
    try {
      setLoading(true);
      const market_emotions = moodOptions.find((res) => res.value === answers.market_emotions)
      answers && answers?.market_emotions ? answers.market_emotions = market_emotions?.label : '';
      console.log("market_emotions", market_emotions?.label);
      console.log("answers", answers);
      const res = await makeApiCall(endpoints.saveOnboardingData, { "market_emotions": answers.market_emotions, "decision_triggers": answers.decision_triggers, "reflection": answers.reflection, "behavioural_patterns": answers.behavioural_patterns },
        {
          Authorization: `Bearer ${user.jwt}`,
        });

      console.log("res", res);
      if (res.isSuccess) {
        updateUser({
          onboarding_complete: true
        })
      }
    
      setLoading(false);
      onHide();

    } catch (error) {
      setLoading(false);
      console.error("API submission error:", error);
    }
  };

  const handleNext = () => {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1].id);
    } else {
      // If we're at the last tab, submit data
      submitData();
    }
  };

  // Get current question based on active tab
  const currentQuestion = questions[activeTab];
  const currentTabIndex = tabs.findIndex((tab) => tab.id === activeTab);
  const isFirstTab = currentTabIndex === 0;
  const isLastTab = currentTabIndex === tabs.length - 1;

  // Get the appropriate options for the current tab
  const getCurrentSliderOptions = () => {
    if (activeTab === "market_emotions") return moodOptions;
    return moodOptions; // Default fallback
  };

  // Render the Dynamic Mood Meter
  const renderDynamicSlider = () => {
    const currentOptions = getCurrentSliderOptions();
    const currentValue = answers[activeTab];

    return (
      <div className="mood-meter-container">
        <div className="controls">
          <div className="emoji-buttons">
            {currentOptions.map((option, index) => (
              <div key={index} className={`emoji-button ${currentValue === index ? "selected" : ""}`}>
                {option.emoji}
              </div>
            ))}
          </div>

          <input
            type="range"
            min="0"
            max={currentOptions.length - 1}
            value={currentValue}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            className="mood-slider"
          />
          {/* <div className="emoji-buttons">
           {currentOptions.map((option, index) => (
              <p key={index} style={{fontSize:'1rem'}} className={`emoji-button ${currentValue === index ? "selected" : ""}`}>
                {option.label} 
              </p>
            ))}
            </div> */}
        </div>
      </div>
    );
  };

  return (
    <Modal show={show} onHide={onHide} centered size="lg" className="investor-profile-modal">
      <Modal.Header className="pb-3" closeButton>
        <Modal.Title className="fw-bold fs-5">Quick Investor Profile</Modal.Title>
      </Modal.Header>
      <Modal.Body className="pt-2">
        {/* Progress Tabs - show filled background for completed tabs */}
        <div
          className="tab-progress-container mt-2 mb-5 rounded-4 p-2 d-flex"
          style={
            {
              "--progress-width": `${(currentTabIndex / tabs.length) * 100}%`,
            } as React.CSSProperties
          }
        >
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeTab;
            const isCompleted = index < currentTabIndex;
            let className = "tab-item rounded-4 p-2";

            if (isActive) className += " active";
            if (isCompleted) className += " completed";
            if (index === 0) className += " first";
            if (index === tabs.length - 1) className += " last";

            return (
              <div key={tab.id} className={className}>
                {tab.label}
              </div>
            );
          })}
        </div>

        {/* Question */}
        <h4 className="fw-bold text-center mb-4" style={{ fontSize: "1.15rem" }}>
          {currentQuestion.text}
        </h4>

        {/* Question Content */}
        {currentQuestion.type === "buttons" ? (
          // Button Options
          <Row className="g-3 mb-4">
            {currentQuestion.options.map((option) => (
              <Col xs={12} md={6} key={option.id}>
                <button
                  className={`btn w-100 py-2 text-center rounded-pill ${answers[activeTab] === option.id ? "investor-profile-btn-active" : "investor-profile-btn"
                    }`}
                  onClick={() => handleButtonSelect(option.id)}
                >
                  {option.label}
                </button>
              </Col>
            ))}
          </Row>
        ) : (
          renderDynamicSlider()
        )}

        {/* Navigation buttons */}
        <div className="d-flex justify-content-between mt-5">
          {!isFirstTab && (
            <Button
              className="px-5 py-2"
              onClick={handlePrev}
              style={{
                color: "#0D0F17",
                border: "1px solid rgba(13, 15, 23, 0.50)",
                background: "#FFF",
              }}
            >
              Prev
            </Button>
          )}
          <div className={"ms-auto"}>
          <Button 
          className="px-5 py-2" 
          onClick={handleNext} 
          style={{ backgroundColor: "#DEE5FF", color: "#2851CE" }}
        >
          {isLastTab ? 
            (loading ? 
              <div 
                className="spinner-border text-primary" 
                style={{ width: '24px', height: '24px' }} 
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>
            : "Complete")
          : "Next"}
        </Button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default InvestorProfileModal;
