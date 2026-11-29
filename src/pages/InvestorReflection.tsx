/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from "react";
import Step1, { emotionObj, InvestorSentimentData, marketStateInterface, sentimentObj, TransformedData } from "../components/investor-reflection/Step1";
import Step2, {  InvestorInfluencingFactor, Step2ResponseData } from "../components/investor-reflection/Step2";
import Step3, { step3Data } from "../components/investor-reflection/Step3";
import Review from "../components/investor-reflection/Review";
import Navbar from "../components/investor-reflection/Navbar";
import useRestApi from "../utils/hooks/useRestAPIHook";
import { endpoints } from "../utils/endpoints";
import { logError } from "../utils/logging";
import { useMarketMindsetRecord } from "../context/useMarketMindsetRecord";
import { DynamicOptionDetails } from "../components/investor-reflection/DynamicMoodMeter";
import SuccessModal from "../components/investor-reflection/SuccessModal";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/useUser";


interface ActionImpulseOption {
  key: string;
  label: string;
}

interface ActionImpulseData {
  master_document_id: string;
  question: string;
  options: ActionImpulseOption[];
  step3_completed: boolean;
  action_impulse: string | null;
}
interface step3Response extends ActionImpulseData {}
interface InvestorReflectionProps {
  // Any props that might be passed to the component, e.g., user details or context
}
export interface MoodStates {
  [key: string]: { value: string; id: string }[]; // or any other expected structure
}

export interface EducationCourse{
    url: string,
    imgAlt: string,
    slug:string,
    title: string,
    read_minutes: number,
}
interface FormattedEmotion {
  value: string;
  id: string;
}

// Helper function to format emotion object
const formatEmotion = (emotion: emotionObj): FormattedEmotion => ({
  value: emotion.emotionsvalue,
  id: emotion.documentId,
});

// Group emotions by sentiment based on category intersection
const createMoodStates = (emotions: emotionObj[], sentiments: sentimentObj[]): MoodStates => {
  const moodStates: MoodStates = {};

  // Group emotions by their categories
  const emotionsByCategory = emotions.reduce<Record<any, FormattedEmotion[]>>((acc, emotion) => {
    if (!acc[emotion.category]) {
      acc[emotion.category] = [];
    }
    acc[emotion.category].push(formatEmotion(emotion));
    return acc;
  }, {} as Record<any, FormattedEmotion[]>);

  // Map sentiments to emotions based on category intersection
  sentiments.forEach((sentiment) => {
    const sentimentCategory = sentiment.category;
    const matchingEmotions = emotionsByCategory[sentimentCategory] || [];
    moodStates[sentiment.sentiment_name] = matchingEmotions;
  });

  return moodStates;
};

const InvestorReflection: React.FC<InvestorReflectionProps> = () => {
  const [currentStep, setCurrentStep] = useState<number>(1); // Track the current step
  const [reflectionData, setReflectionData] = useState<{
    step1: InvestorSentimentData;
    step2: InvestorInfluencingFactor;
    step3: step3Data;
  }>({
    step1: {
      investor_sentiment_id: '',
      investor_market_mindset_record_id: '',
      investor_emotions_id: [],
      market_change_value: 0,
      email: '',
      investor_id: '',
      current_closing_price: 0,
      change_amount: 0,
      emotions: [],
      mood: '',
    },
    step2: {
      email: '',
      investor_influencing_factors_id: [],
      investor_id: 0,
      investor_market_mindset_record_id: '',
      other_factors: '',
      investor_emotion_category: '',
      selectedExternalFactors: [],
      selectedPersonalCircumstances: [],
      selectedThinkingPatternToday: [],
    },
    step3: {
      action_impulse_master_id: '',
      action_impulse: '',
      investor_id: 0,
      investor_market_mindset_record_id: '',
      email: '',
    },
  });
  
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [climateText, setClimateText] = useState<string | null>(null);
  const [climateLoading, setClimateLoading] = useState<boolean>(false);
  const [background, setBackground] = useState("linear-gradient(111deg, rgb(155, 180, 255) 0%, rgb(155, 180, 255) 100%)");
  const [dominantFeeling, setDominantFeeling] = useState<string[]>([]);
  const [selectedDominantFeelingId, setDominantFeelingId] = useState<string[]>([]);
  const [selectedActionImpulse, setSelectedActionImpulse] = useState("");

  const [actionImpulseData, setActionImpulseData] = useState<ActionImpulseData>({
    master_document_id: "",
    question: "",
    options: [],
    step3_completed: false,
    action_impulse: null,
  });

  const [educationContent,setEducationContent] = useState<EducationCourse>({
    url:'/images/placeholder.svg',
    imgAlt: 'Recency Bias',
    slug:'library/overcoming-bias/recency-bias-in-investing',
    title: 'Recency Bias: Why We Overweight Recent Trends in Investing',
    read_minutes: 6,
  })

  const [externalFactors, setExternalFactors] = useState<{ value: string; id: string }[]>([]);
  const [thinkingPatternToday, setThinkingPatternToday] = useState<{ value: string; id: string }[]>([]);
  const [personalCircumstances, setPersonalCircumstances] = useState<{ value: string; id: string }[]>([]);
  const [additionalFactor, setAdditionalFactor] = useState<string>("");
  const [selectedStep2OptionsId, setSelectedStep2OptionsId] = useState<string[]>([]);

  const toggleOption = (option: string) => {
    setSelectedActionImpulse(option);
  };

  const toggleDominantFeeling = (feeling: string, id: string) => {
    setDominantFeeling((prev) => (prev.includes(feeling) ? prev.filter((f) => f !== feeling) : [...prev, feeling]));

    setDominantFeelingId((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

 
  const {updateUser} = useUser()
  const navigate = useNavigate();

  const [selectedExternalFactors, setSelectedExternalFactors] = useState<string[]>([]);

  const [selectedPersonalCircumstances, setSelectedPersonalCircumstances] = useState<string[]>([]);

  const [selectedThinkingPatternToday, setSelectedThinkingFactors] = useState<string[]>([]);

  const [selectedEmotionCategory, setSelectedEmotionCategory] = useState<"comfortable" | "uncomfortable" | "neutral">("comfortable");

  const toggleExternalFactor = (factor: string, id: string) => {
    setSelectedExternalFactors((prev) => (prev.includes(factor) ? prev.filter((item) => item !== factor) : [...prev, factor]));
    setSelectedStep2OptionsId((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const togglePersonalCircumstance = (circumstance: string, id: string) => {
    setSelectedPersonalCircumstances((prev) =>
      prev.includes(circumstance) ? prev.filter((item) => item !== circumstance) : [...prev, circumstance]
    );
    setSelectedStep2OptionsId((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const toggleThinkingPatternToday = (factor: string, id: string) => {
    setSelectedThinkingFactors((prev) => (prev.includes(factor) ? prev.filter((item) => item !== factor) : [...prev, factor]));
    setSelectedStep2OptionsId((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
    console.log("selectedDominantFeelingId",selectedDominantFeelingId);
  };

  /**
   * "factor_categories": [
      {
        "factor_category": "Personal Circumstances",
        "factors": [
          {
            "documentId": "a1jsgjyhjjjaw9l80bclpkuo",
            "factor_value": "Changes in personal finances"
          },
          {
            "documentId": "cir576pme93rn6lck3v0215m",
            "factor_value": "Recent investment results"
          },
          {
            "documentId": "vlcb104wa34cdlzrxbqoak0n",
            "factor_value": "Advice from others"
          },
          {
            "documentId": "syxvaho5s5bxwbwp2cf3uyk2",
            "factor_value": "Shift in risk tolerance"
          }
        ]
      },
      {
        "factor_category": "External Factors",
        "factors": [
          {
            "documentId": "b7pytfvpxb2gchgehct2wg01",
            "factor_value": "Market volatility"
          },
          {
            "documentId": "klvxijep0zdlgja3sgz5g9rh",
            "factor_value": "Economic indicators"
          },
          {
            "documentId": "kdpt9sex6vucvfty58ps6lzn",
            "factor_value": "Company-specific news"
          },
          {
            "documentId": "kder2rncov2de9emt73se24d",
            "factor_value": "Industry or sector trends"
          },
          {
            "documentId": "gve9dvn452cjxgmpw5emp7cc",
            "factor_value": "Global events"
          },
          {
            "documentId": "td0tmgjcd5wuyytpkiqcsmdl",
            "factor_value": "Regulatory changes"
          },
          {
            "documentId": "elr3npzz1dajszkwlai2cd85",
            "factor_value": "News and media reports"
          }
        ]
      },
      {
        "factor_category": "Thinking Pattern Today",
        "factors": [
          {
            "documentId": "szx0d0yaldo0sqdoyho75fsx",
            "factor_value": "Excitement about potential gains"
          },
          {
            "documentId": "fvquzic02mwgajq7uvwmm23l",
            "factor_value": "Confidence in analysis and market views"
          },
          {
            "documentId": "u6sgal0hxeo8w2u6oe6tw52s",
            "factor_value": "Gut feeling"
          },
          {
            "documentId": "slljcsf1rwxrqc58egljungn",
            "factor_value": "Following popular market trends"
          },
          {
            "documentId": "wkdhzezhhnlihh9f9nd1ykmk",
            "factor_value": "Adapting to new market information"
          },
          {
            "documentId": "lfe6jz9jegvbz8aegkg6ki9d",
            "factor_value": "Fear of missing out"
          },
          {
            "documentId": "d32i6bygr6px4eqfknklsuxg",
            "factor_value": "Seeking information that confirms my existing views"
          },
          {
            "documentId": "hdqfah8vt7hbzfooxwu27tb7",
            "factor_value": "Following my investment plan"
          },
          {
            "documentId": "jf44idgw2t8716grsvm9wtdk",
            "factor_value": "Concern about losses"
          }
        ]
      }
    ],
   */

  const [sliderOptions, setSliderOptions] = useState<Array<sentimentObj>>([]);
  const { makeApiCall, loading } = useRestApi();
  const { makeApiCall:makeStep3ApiCall, loading:step3loading } = useRestApi();
  const { marketMindset } = useMarketMindsetRecord();
  const [sliderValue, setSliderValue] = useState(3);
  const [moodStates, setMoodStates] = useState<MoodStates | undefined>(undefined);
  const [moodOptions, setMoodOptions] = useState<DynamicOptionDetails[]>([]);
  const [marketState, setMarketState] = useState<marketStateInterface>({
    vix: {
      closing: 0,
      changePercent: 0,
      changeAmount: 0,
    },
    nifty: {
      closing: 0,
      changePercent: 0,
      changeAmount: 0,
    },
  });

  async function fetchStep1Data() {
    const token = localStorage.getItem("jwt");
    if (token && sliderOptions.length === 0) {
      try {
        const response: TransformedData = await makeApiCall(endpoints.getStep1Data + `?investor_market_mindset_record_id=${marketMindset.id}`, null, {
          Authorization: `Bearer ${token}`,
        });
        console.log("step1 response", response.data);
        const arr: DynamicOptionDetails[] = [];
        const sortedSentiments = response.data.sentiments.sort((a, b) => a.sentiment_value - b.sentiment_value);

        sortedSentiments.length > 0 &&
          sortedSentiments.map((res) => {
            const optionDetails: DynamicOptionDetails = {
              emoji: res.sentiment_emoji,
              label: res.sentiment_label,
              bgColor: res.sentiment_bg_color_class,
              color: res.sentiment_color_class,
              sentiment: res.sentiment_name,
              marketState: res.sentiment_state,
            };
            arr.push(optionDetails);
          });
        setSliderOptions(sortedSentiments);

        setMoodOptions(arr);
        setMoodStates(createMoodStates(response.data.emotions, response.data.sentiments));
        console.log(moodStates);

        const fetchSliderData = (value: number) => {
          if (value === -4) {
            return 0;
          } else if (value === -3) {
            return 1;
          } else if (value === -2) {
            return 2;
          } else if (value === 0) {
            return 3;
          } else if (value === 2) {
            return 4;
          } else if (value === 3) {
            return 5;
          } else if (value === 4) {
            return 6;
          }
          return 4;
        };

        if (response.data.market_data) {
          const marketData: marketStateInterface = marketState;

          response.data.market_data.map((res) => {
            if (res.index === "Nifty 50") {
              (marketData.nifty.changeAmount = res.dayChangePoints),
                (marketData.nifty.changePercent = res.dayChangePercentage),
                (marketData.nifty.closing = res.totalPoints);
            } else if (res.index === "Vix") {
              (marketData.vix.changeAmount = res.dayChangePoints),
                (marketData.vix.changePercent = res.dayChangePercentage),
                (marketData.vix.closing = res.totalPoints);
            }
          });

          setMarketState(marketData);
        }

        if (response.data.step1_completed && response.data.sentiments && response.data.selected_emotions) {
          const sentiment = response.data.sentiments.find((res) => res.documentId === response.data.selected_emotions?.sentiment_id);
          setSliderValue(fetchSliderData(sentiment?.sentiment_value ?? 0));
          const arr = response.data.selected_emotions.emotions.map((res) => res.emotion_value);
          setDominantFeeling(arr);
        }

      } catch (error) {
        console.error("Error fetching step1 data", error);
        logError(`Error fetching step1 data : ${error}`, "step1.tsx", "fetchStep1Data");
      }
    }
  }


  async function fetchStep2Data() {
    const token = localStorage.getItem("jwt");
    if (token && (externalFactors.length === 0 || thinkingPatternToday.length === 0 || personalCircumstances.length === 0)) {
      try {
        const response: Step2ResponseData = await makeApiCall(
          endpoints.getStep2Data + `?investor_market_mindset_record_id=${marketMindset.id}`,
          null,
          {
            Authorization: `Bearer ${token}`,
          }
        );
        console.log("step2 response", response.data);
        const factorCategories = response.data.factor_categories;

        // Helper function to transform factors
        const transformFactors = (factors: Array<{ documentId: string; factor_value: string }>) =>
          factors.map((factor) => ({
            id: factor.documentId,
            value: factor.factor_value,
          }));

        // Extract and transform factors for each category
        const personalCircumstances = transformFactors(
          factorCategories.find((category) => category.factor_category === "Personal Circumstances")?.factors || []
        );

        const externalFactors = transformFactors(
          factorCategories.find((category) => category.factor_category === "Market_External Triggers")?.factors || []
        );

        const thinkingPatternToday = transformFactors(
          factorCategories.find((category) => category.factor_category === "Behavioral Patterns")?.factors || []
        );

        // Set the state for each category
        setPersonalCircumstances(personalCircumstances);
        setExternalFactors(externalFactors);
        setThinkingPatternToday(thinkingPatternToday);

        if (response.data.step2_completed && response.data.selected_mappings) {
          const selectedEfactor: string[] = [],
            selectedTPfactor: string[] = [],
            selectedPCfactor: string[] = [];
          const selectedEfactorId: string[] = [],
            selectedTPfactorId: string[] = [],
            selectedPCfactorId: string[] = [];

          response.data.selected_mappings.forEach((res) => {
            if (res.factor_category === "Market_External Triggers") {
              selectedEfactor.push(res.factor_value);
              selectedEfactorId.push(res.documentId);
            } else if (res.factor_category === "Personal Circumstances") {
              selectedPCfactor.push(res.factor_value);
              selectedPCfactorId.push(res.documentId);
            } else if (res.factor_category === "Behavioral Patterns") {
              selectedTPfactor.push(res.factor_value);
              selectedTPfactorId.push(res.documentId);
            }
          });

          setSelectedExternalFactors(selectedEfactor);
          setSelectedPersonalCircumstances(selectedPCfactor);
          setSelectedThinkingFactors(selectedTPfactor);
          setAdditionalFactor(response.data.other_factors);
          setSelectedStep2OptionsId(selectedEfactorId.concat(selectedPCfactorId.concat(selectedTPfactorId)));
        }
      } catch (error) {
        console.error("Error fetching step1 data", error);
        logError(`Error fetching step1 data : ${error}`, "step1.tsx", "fetchStep1Data");
      }
    }
  }

  async function fetchStep3Data() {
    const token = localStorage.getItem('jwt');
    if (token) {
      try {
        const response:step3Response = await makeStep3ApiCall(endpoints.getStep3Data+`?investor_market_mindset_record_id=${marketMindset.id}`,null,{
          Authorization: `Bearer ${token}`,
        });
        console.log("step3 response",response);
        setActionImpulseData(response);
        if(response.step3_completed && response.action_impulse)
        {
          setSelectedActionImpulse(response.action_impulse);
        }
      } catch (error) {
        console.error("Error fetching step3 data", error);
        logError(`Error fetching step3 data : ${error}`,'step3.tsx','fetchStep3Data');
      }
    }
  }

  async function fetchMarketClimateLine() {
    const token = localStorage.getItem("jwt");
    if (token) {
      setClimateLoading(true);
      try {
        const response: any = await makeApiCall(endpoints.getMarketClimateLine, null, {
          Authorization: `Bearer ${token}`,
        });
        if (response?.data?.climate_line) {
          setClimateText(response.data.climate_line);
        }
      } catch (error) {
        console.error("Error fetching market climate line", error);
      } finally {
        setClimateLoading(false);
      }
    }
  }

  useEffect(() => {
    if (currentStep === 3 && !actionImpulseData?.master_document_id) {
      fetchStep3Data();
    }
  }, [currentStep, actionImpulseData?.master_document_id]);

  useEffect(() => {
    if (marketMindset.id && sliderOptions.length === 0) {
      fetchStep1Data();
      fetchStep2Data();
      fetchMarketClimateLine();
    }
  }, [marketMindset,marketMindset.id]);

  const handleSliderChange = (color: string, index: any) => {
    if (index!==null && index!==undefined ) {
      setSliderValue(index);
      if (index === 3) {
        setSelectedEmotionCategory("neutral");
      } else if (index < 3) {
        setSelectedEmotionCategory("uncomfortable");
      } else if (index > 3) {
        setSelectedEmotionCategory("comfortable");
      }
    }
    setBackground(color);
    // handleResetValues();
  };

  // Move to the next step and store the data from the current step
  const handleNextStep = (stepData: any) => {
    setReflectionData((prevData: any) => ({
      ...prevData,
      [`step${currentStep}`]: stepData,
    }));
    setCurrentStep((prevStep) => prevStep + 1); // Move to the next step
  };

  // Move to the previous step
  const handlePreviousStep = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  // Final submit function, called when the user submits their reflection in the Review screen
  const handleSubmit = (finalData: EducationCourse) => {
    console.log("Final Reflection Data:", finalData);
    setEducationContent(finalData);
    setShowSuccessModal(true);
  };

  // Close the success modal and optionally redirect
  const handleCloseModal = () => {
    updateUser({
      reflected_today:true
    })
    setShowSuccessModal(false);
    navigate("/");

  };

  // Render the appropriate step based on the current step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1
            onNext={handleNextStep}
            sliderOptions={sliderOptions}
            onSliderChange={handleSliderChange}
            sliderValue={sliderValue}
            dominantFeeling={dominantFeeling}
            toggleDominantFeeling={toggleDominantFeeling}
            moodStates={moodStates}
            moodOptions={moodOptions}
            marketData={marketState}
            loading={loading}
            climateText={climateText}
            climateLoading={climateLoading}
          />
        );
      case 2:
        return (
          <Step2
            loading={loading}
            onNext={handleNextStep}
            previousData={reflectionData.step1}
            handlePrevStep={handlePreviousStep}
            selectedEmotionCategory={selectedEmotionCategory}
            selectedExternalFactors={selectedExternalFactors}
            selectedThinkingPatternToday={selectedThinkingPatternToday}
            selectedPersonalCircumstances={selectedPersonalCircumstances}
            toggleExternalFactor={toggleExternalFactor}
            toggleThinkingPatternToday={toggleThinkingPatternToday}
            togglePersonalCircumstance={togglePersonalCircumstance}
            externalFactors={externalFactors}
            personalCircumstances={personalCircumstances}
            thinkingPatternToday={thinkingPatternToday}
            selectedStep2OptionsId={selectedStep2OptionsId}
            otherFactors={additionalFactor}
          />
        );
      case 3:
        return (
          <Step3
            onNext={handleNextStep}
            previousData={reflectionData.step2}
            handlePrevStep={handlePreviousStep}
            actionImpulseQuestion={actionImpulseData?.question || ""}
            actionImpulseOptions={actionImpulseData?.options || []}
            toggleOption={toggleOption}
            selectedOption={selectedActionImpulse}
            actionImpulseDocumentId={actionImpulseData?.master_document_id || ""}
            step3loading={step3loading}
          />
        );
      case 4:
        return <Review onSubmit={handleSubmit} previousData={reflectionData} handlePrevStep={handlePreviousStep} />;
      default:
        return (
          <Step1
            onNext={handleNextStep}
            sliderOptions={sliderOptions}
            onSliderChange={handleSliderChange}
            sliderValue={sliderValue}
            dominantFeeling={dominantFeeling}
            toggleDominantFeeling={toggleDominantFeeling}
            moodStates={moodStates}
            moodOptions={moodOptions}
            marketData={marketState}
            loading={loading}
            climateText={climateText}
            climateLoading={climateLoading}
          />
        );
    }
  };

  return (
    <div style={{ background: loading ? "linear-gradient(111deg, rgb(155, 180, 255) 0%, rgb(155, 180, 255) 100%)" : background }}>
      <Navbar />
      <section className="banner-section full-height bg-transparent" style={{ background: "none" }}>
        <div className="container">
          <div className="section-wrapper pb-5">
            {/* Render the current step */}
            {renderStep()}

            {/* Show a success modal when reflection is submitted */}
            <SuccessModal show={showSuccessModal} handleClose={handleCloseModal} educationTitle={educationContent.title} imgUrl={educationContent.url} contentUrl={educationContent.slug} minuteRead={educationContent.read_minutes}/>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InvestorReflection;
