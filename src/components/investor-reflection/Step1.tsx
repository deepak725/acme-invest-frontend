import React, { useEffect, useState } from "react";
import { Card, Button, Spinner, Col, Row } from "react-bootstrap";
import MarketCard from "./MarketCard";
import FactorsCard from "./FactorsCard";
import MarketClimateCard from "./MarketClimateCard";
import DynamicMoodMeter, { DynamicOptionDetails } from "./DynamicMoodMeter";
import ProgressSteps from "./ProgressSteps";
import Skeleton from "react-loading-skeleton";
import { MoodStates } from "../../pages/InvestorReflection";
import { useUser } from "../../context/useUser";
import { useMarketMindsetRecord } from "../../context/useMarketMindsetRecord";
import { endpoints } from "../../utils/endpoints";
import useRestApi from "../../utils/hooks/useRestAPIHook";
import ScrollToTop from "../common/ScrollToTop";

export interface MarketData {
  index: string;
  dayChangePoints: number;
  dayChangePercentage: number;
  totalPoints: number;
}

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

export interface emotionObj {
  emotionsvalue: string;
  category: string;
  documentId: string;
}
export interface TransformedData {
  data: {
    sentiments: Array<sentimentObj>;
    categories: Array<{
      category_name: string;
    }>;
    emotions: Array<emotionObj>;
    market_data: MarketData[];
    step1_completed: boolean;
    selected_emotions?: {
      emotions: { emotion_value: string; document_id: string }[];
      category: string;
      sentiment_id: string;
    };
  };
}
export interface InvestorSentimentData {
  investor_sentiment_id: string; // The sentiment name associated with the slider value
  investor_market_mindset_record_id: string; // The document ID for the sentiment
  investor_emotions_id: string[]; // The dominant feeling
  market_change_value: number; // The market change percentage
  email: string; // The user's email
  investor_id: string | number; // The user's ID
  current_closing_price: number;
  change_amount: number;
  emotions: string[];
  mood: string;

}
export interface marketStateInterface {
  vix: {
    closing: number;
    changePercent: number;
    changeAmount: number;
  };
  nifty: {
    closing: number;
    changePercent: number;
    changeAmount: number;
  };
}
interface Step1Props {
  onNext: (data: any) => void; // Function to pass data to the parent component
  onSliderChange: (color: string, index?: number) => void; // Function to handle slider color change
  //Have to bring these variable at page level. here in component level it get resets if visit again which should not be the case.
  sliderOptions: Array<sentimentObj>;
  sliderValue: number;
  dominantFeeling: string[];
  toggleDominantFeeling: (feeling: string, id: string) => void;
  moodStates: MoodStates | undefined;
  moodOptions: DynamicOptionDetails[];
  marketData: marketStateInterface;
  loading: boolean;
  climateText: string | null;
  climateLoading: boolean;
}

const Step1: React.FC<Step1Props> = ({
  onNext,
  onSliderChange,
  sliderOptions,
  sliderValue,
  dominantFeeling,
  toggleDominantFeeling,
  moodStates,
  moodOptions,
  marketData,
  loading,
  climateText,
  climateLoading,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [options, setOptions] = useState<{ value: string; id: string }[]>([]);
  // Add state to track selected sentiment directly
  const [selectedSentiment, setSelectedSentiment] = useState("");

  useEffect(() => {
    if (sliderOptions.length) {
      onSliderChange(sliderOptions[sliderValue].sentiment_bg_color_class);

      // Initialize selected sentiment
      const initialSentiment = sliderOptions[sliderValue]?.sentiment_name || "";
      setSelectedSentiment(initialSentiment);

      if (moodStates && initialSentiment) {
        setOptions(moodStates[initialSentiment as keyof typeof moodStates] || []);
      }
    }
  }, [sliderOptions, moodStates, sliderValue]);

  const { user } = useUser();
  const { marketMindset } = useMarketMindsetRecord();
  const { makeApiCall, loading: apiCalling } = useRestApi();

  const handleSliderChange = (index: number) => {
    // Capture sentiment name directly
    const sentiment = sliderOptions[index]?.sentiment_name || "";

    // Update local tracking state
    setSelectedSentiment(sentiment);

    if (onSliderChange) {
      onSliderChange(sliderOptions[index].sentiment_bg_color_class, index);
    }

    if (moodStates && sentiment) {
      setOptions(moodStates[sentiment as keyof typeof moodStates] || []);
    }
  };

  // Handle next button click
  const handleNextClick = async () => {
    if (dominantFeeling.length === 0) {
      setError("Please select your dominant investing feeling.");
      return;
    }
    setError(null); // Reset error if all fields are valid
    const emotionIds: string[] = options.filter((res) => dominantFeeling.includes(res.value)).map((res) => res.id);
    const data: InvestorSentimentData = {
      investor_sentiment_id: sliderOptions[sliderValue].documentId,
      investor_market_mindset_record_id: marketMindset.id,
      investor_emotions_id: emotionIds,
      market_change_value: marketData.nifty.changePercent,
      current_closing_price: marketData.nifty.closing,
      change_amount: marketData.nifty.changeAmount,
      email: user.email,
      investor_id: user.id,
      emotions: dominantFeeling,
      mood: sliderOptions[sliderValue].sentiment_name,
    };
    console.log("data", data);
    const token = localStorage.getItem("jwt");
    if (token) {
      try {
        const res = await makeApiCall(endpoints.saveStep1Data, data, {
          Authorization: `Bearer ${token}`,
        });
        console.log("step 1 success:", res);
        onNext(data);
      } catch (err) {
        console.log("error", err);
      }
    }
    // Send the data to parent component (InvestorReflection)
  };

  return (
    <>
      <ScrollToTop />
      <ProgressSteps currentStep={1} />
      <div className="steps step1-container">
        <h3 className="question-title mb-4">Market Sentiment Check</h3>

        {/* Market Climate Context Line */}
        <Row className="mb-4">
          <Col xs={12} lg={8}>
            <MarketClimateCard climateText={climateText} loading={climateLoading} />
          </Col>
        </Row>

        {/* Market data section */}
        <Row className="mb-4 g-3">
          {/* Vix Card */}
          <Col xs={12} sm={6} lg={4}>
            <MarketCard
              title="India VIX"
              closing={marketData.vix.closing}
              changeAmount={marketData.vix.changeAmount}
              changePercent={marketData.vix.changePercent}
              gradient="linear-gradient(0deg, #E0FFDD 0%, #FFFFFF 100%)"
              className="me-3"
              loading={marketData.vix.closing === 0}
            />
          </Col>

          {/* Nifty Card */}
          <Col xs={12} sm={6} lg={4}>
            <MarketCard
              title="Nifty 50"
              closing={marketData.nifty.closing}
              changeAmount={marketData.nifty.changeAmount}
              changePercent={marketData.nifty.changePercent}
              gradient="linear-gradient(0deg, #FFE0DA 0%, #FFFFFF 100%)"
              className="me-3"
              loading={marketData.nifty.closing === 0}
            />
          </Col>
        </Row>


        {/* Slider for mood selection */}
        <Card className="mood-selection-card mb-4 bg-transparent border-0">
          <Card.Body>
            <h5 className="mt-4 mb-5">How are you feeling about your investment in the market?</h5>
            {moodOptions.length > 0 ? (
              <DynamicMoodMeter options={moodOptions} value={sliderValue} onValueChange={handleSliderChange} />
            ) : (
              <>
                <Skeleton height={30} width="70%" className="mb-4" />
                <Skeleton height={150} borderRadius={20} />
              </>
            )}
          </Card.Body>
        </Card>

        <h3 className="question-title">Emotion Check</h3>
        <h5 className="question mb-4">What's driving your sentiment today? Select the emotion that best represents your feeling: </h5>

        {sliderOptions.length > 0 && options.length ? (
          <FactorsCard
            title={selectedSentiment}
            options={options}
            selectedOptions={dominantFeeling}
            onToggle={toggleDominantFeeling}
            background="linear-gradient(90deg, rgba(52, 148, 230, 0.30) 0%, rgba(236, 110, 173, 0.30) 100%)"
          />
        ) : (
          <>
            <Skeleton height={30} width="50%" className="mb-3" />
            <Skeleton height={150} className="mb-4" borderRadius={30} />
          </>
        )}

        {/* Error message */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Navigation buttons */}
        <div className="d-flex justify-content-between">
          {/* <Button disabled={apiCalling || loading || false} className="reflection-nav-button" onClick={handleNextClick}>
            Continue to Step 2
          </Button> */}

          <Button disabled={apiCalling || loading || false} className="reflection-nav-button px-4" onClick={handleNextClick}>
            {apiCalling || loading ? (
              <>
                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Loading...
              </>
            ) : (
              "Continue to Step 2"
            )}
          </Button>
        </div>
      </div>
    </>
  );
};

export default Step1;
