import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Navbar from "../components/common/Navbar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import ReflectionStreak from "../components/dashboard/ReflectionStreak";
import EmotionalResilienceScore from "../components/dashboard/EmotionalResilienceScore";
import EmotionalResilienceChart from "../components/dashboard/EmotionalResilienceChart";
import MarketEmotionChart from "../components/dashboard/MarketEmotionChart";
import InfluenceFactor from "../components/dashboard/InfluenceFactor";
import RecentNotes from "../components/dashboard/RecentNotes";
import KeyInsights, { InsightItem } from "../components/dashboard/KeyInsights";
import EducationalContent from "../components/dashboard/EducationalContent";
import { useUser } from "../context/useUser";
import { endpoints } from "../utils/endpoints";
import useRestApi from "../utils/hooks/useRestAPIHook";
import Skeleton from "react-loading-skeleton";
import Reminder from "../components/dashboard/Reminder";
import { useMarketMindsetRecord } from "../context/useMarketMindsetRecord";
import { logError } from "../utils/logging";
import Disclaimer from "../components/dashboard/Disclaimer";
import CheckInModal from "../components/investor-reflection/CheckInModal";
import { useNavigate } from "react-router-dom";

interface DashboardProps {
  userData: {
    name: string;
    highVolatilityDays: number;
    weekChange: number;
  };
}
export interface CheckinEntry {
  date: string;
  status: "COMPLETE" | "MISSED" | "INCOMPLETE";
}
export interface NudgeMessage {
  message: string;
  isSeen: boolean;
  messageSentiment: "comfortable"|"uncomfortable"|"neutral";
  date:string;
}

export interface DashboardMarketCard {
  closing: number;
  changeAmount: number;
  changePercent: number;
}
export interface StreakData {
  current_streak: number;
  total_checkin: number;
  longest_streak: number;
  resilienceScore: number;
  last_recent_days: CheckinEntry[];
  resilenceTrend: "Improving" | "Declining" | "Neutral";
  avgResilenceScore: number;
  percentageChange: number;
  next_streak_milestone: number;
  first_checkin_date: string;
  marketData: DashboardMarketCard;
}

const Dashboard: React.FC<DashboardProps> = ({ userData }) => {
  const { user } = useUser();
  const { makeApiCall: makeNotesApiCall, loading: notesApiLoading } = useRestApi();
  const { makeApiCall: makeErScoreApiCall, loading: erScoreApiLoading } = useRestApi();
  const { makeApiCall: makeStreakApiCall, loading: streakApiLoading } = useRestApi();
  const { makeApiCall: makeNudgeApiCall, loading: nudgeLoading } = useRestApi();
  const { makeApiCall: makeKeyInsightsApiCall, loading: keyInsightsLoading } = useRestApi();
  const [showCheckin,setShowCheckin] = useState<boolean>(false);
  const [keyInsights, setKeyInsights] = useState<InsightItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [streakData, setStreakData] = useState<StreakData>({
    current_streak: 0,
    total_checkin: 0,
    longest_streak: 0,
    resilienceScore: 0,
    last_recent_days: [],
    resilenceTrend: "Neutral",
    avgResilenceScore: 0,
    percentageChange: 0,
    next_streak_milestone: 0,
    first_checkin_date: "2025-04",
    marketData: {
      closing: 0,
      changeAmount: 0,
      changePercent: 0,
    },
  });
  const[isReflectionButtonDisabled,setIsReflectionButtonDisabled] = useState<boolean>(true)
  const [resilienceAnalysisData, setResilienceAnalysisData] = useState<ResilienceAnalysisData>({
    result: [],
    domain: [],
    lowestChange: 0,
    highestChange: 0,
    filteredDates: [],
    firstCheckInDate: "",
    scoreDomain: [],
    lowestScore: 0,
    highestScore: 0,
  });

  const [marketEmotionAnalysisData, setMarketEmotionAnalysisData] = useState<MarketEmotionData>({
    marketEmotionResult: [],
    marketDomain: [],
    highestMarketChange: 0,
    lowestMarketChange: 0,
    filteredMindsetRecordDates: [],
  });

  const [noteAndInsights, setNoteAndInsights] = useState<notesAndInsights>({
    notes: [],
    insights: [],
    recommended_course: [],
  });

  const [influenceFactorsAnalysisData, setInfluenceFactorsAnalysisData] = useState<InfluenceFactorsAnalysisData>({
    factors: [],
  });

  const [nudges,setNudges] = useState<NudgeMessage[]>([]);
  const navigate = useNavigate();
  async function fetchRecentNotesAndInsights() {
    try {
      const token = localStorage.getItem("jwt");
      const notesAndInsights: notesAndInsights = await makeNotesApiCall(
        endpoints.fetchRecentNotesAndInsights + `?investor_id=${user.id}&limit=0`,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );
      console.log("notesAndInsights response", notesAndInsights);
      setNoteAndInsights(notesAndInsights);
    } catch (error) {
      console.error("Error while fetching notes", error);
    }
  }

  async function fetchKeyInsightsData() {
    try {
      const token = localStorage.getItem("jwt");
      const response: { insights: InsightItem[]; generated_at: string | null } = await makeKeyInsightsApiCall(
        endpoints.fetchKeyInsights + `?investor_id=${user.id}`,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );
      console.log("keyInsights response", response);
      setKeyInsights(response?.insights ?? []);
    } catch (error) {
      console.error("Error while fetching key insights", error);
    }
  }
  async function fetchResilienceData(fromDate: string, toDate: string) {
    try {
      const token = localStorage.getItem("jwt");
      const fetchResilienceData: MarketAnalysisData = await makeErScoreApiCall(
        endpoints.fetchResilienceAndEmotionalAnalysisData + `?investor_id=${user.id}&from_date=${fromDate}&to_date=${toDate}&volatility=HIGH`,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );

      setResilienceAnalysisData(
        fetchResilienceData && fetchResilienceData.resilienceAnalysisData ? fetchResilienceData.resilienceAnalysisData : resilienceAnalysisData
      );
      setMarketEmotionAnalysisData(
        fetchResilienceData && fetchResilienceData.marketEmotionData ? fetchResilienceData.marketEmotionData : marketEmotionAnalysisData
      );
      setInfluenceFactorsAnalysisData(
        fetchResilienceData && fetchResilienceData.influenceFactorsAnalysisData
          ? fetchResilienceData.influenceFactorsAnalysisData
          : influenceFactorsAnalysisData
      );
      console.log("fetchResilienceData response", fetchResilienceData);
    } catch (error) {
      console.error("Error while fetching notes", error);
    }
  }
  async function fetchStreakRecord() {
    try {
      const token = localStorage.getItem("jwt");
      const fetch_streak_record: any = await makeStreakApiCall(endpoints.fetchStreakRecord + `?investor_id=${user.id}`, null, {
        Authorization: `Bearer ${token}`,
      });
      console.log("fetch_streak_record response", fetch_streak_record);
      setStreakData(fetch_streak_record && fetch_streak_record.investorStreakRecord ? fetch_streak_record.investorStreakRecord : streakData);
    } catch (error) {
      console.error("Error while fetching notes", error);
    }
  }
  async function fetchDashboardData() {
    const token = localStorage.getItem("jwt");
    setIsLoading(true);
    if (token && user.email) {
      try {
        await Promise.all([fetchRecentNotesAndInsights(), fetchStreakRecord(), fetchUserNudges(), fetchKeyInsightsData()]);
      } catch (error) {
        console.log("error while fetching dashboard data", error);
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
    }
  }

  async function fetchUserNudges() {
    try {
      const token = localStorage.getItem("jwt");
      const nudgeResponse: {isSucess:boolean,nudges:NudgeMessage[]} = await makeNudgeApiCall(
        endpoints.fetchCurrentUserNudge + `?user_id=${user.id}`,
        null,
        {
          Authorization: `Bearer ${token}`,
        }
      );
      if(nudgeResponse.nudges.length > 2)
      {
        const tempNudge:NudgeMessage[] = [];
        nudgeResponse.nudges.map((res,i)=>{
          if(i<2)
          {
            res.isSeen = true;
            tempNudge.push(res);
          }
        })
        setNudges(tempNudge);
      }else
      {
        nudgeResponse.nudges.map((res,i)=>{
          if(i<2)
          {
            res.isSeen = true;
          }
        })
        setNudges(nudgeResponse.nudges);
      }
      console.log("notesAndInsights response", nudgeResponse);
    } catch (error) {
      console.error("Error while fetching notes", error);
    }
  }
 const handleAnalyseButtonClick = () => {
    const element = document.getElementById('charts');
    if (element) {
      const yOffset = -100; // scroll 100px *before* the element
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  async function updateUserNuges(){
    const data = {
      email: user.email,
      user_id: user.id,
      nudges:nudges
    };
    console.log("data", data);
    const token = localStorage.getItem("jwt");
    if (token) {
      try {
        await makeNudgeApiCall(endpoints.updateUserNudge, data, {
          Authorization: `Bearer ${token}`,
        });
      } catch (err) {
        console.error(err);
      }
    }
  }
  const{marketMindset,updateMarketMindsetRecord} = useMarketMindsetRecord();
  useEffect(()=>{
    if(marketMindset.id && !user.reflected_today)
    {
      setIsReflectionButtonDisabled(false);
      if(user.onboarding_complete && marketMindset.status!=='DONE')
      {
        setShowCheckin(true);
      }
    }else
    {
      setIsReflectionButtonDisabled(true);
    }
},[marketMindset,user]);

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  async function fetchReflectionId() {
    const token = localStorage.getItem("jwt");
    if (token && user.email && !marketMindset.id && !marketMindset.message) {
      try {
        const response: any = await makeNudgeApiCall(
          endpoints.getReflection,
          {
            email: user.email,
            tenant_id: import.meta.env.VITE_TENANT_ID,
          },
          {
            Authorization: `Bearer ${token}`,
          }
        );
        console.log("response", response);
        updateMarketMindsetRecord({ id: response.investor_market_mindset_record.id, status: response.investor_market_mindset_record.status,message:response.investor_market_mindset_record.status,nextReflectionDate:response.investor_market_mindset_record.nextReflectionDate });
      } catch (error) {
        console.error("Error fetching reflection id:", error);
        logError(`Error fetching user id : ${error}`, "investorReflection.tsx", "fetchReflectionId");
      }
    }
  }

  useEffect(() => {
    fetchReflectionId();
  }, [user]);
  
  // Card skeleton for consistent loading UI
  const CardSkeleton = ({ height = 200 }: { height?: number }) => (
    <Card className="h-100 p-2" style={{ borderRadius: "20px", boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)" }}>
      <Card.Body>
        <Skeleton height={30} width="60%" style={{ marginBottom: "1rem" }} />
        <Skeleton height={height - 50} />
      </Card.Body>
    </Card>
  );

  // Dashboard header skeleton
  const DashboardHeaderSkeleton = () => (
    <div className="mb-4">
      <Skeleton height={40} width="30%" style={{ marginBottom: "1rem" }} />
      <Row className="g-3">
        <Col md={4}>
          <Skeleton height={90} />
        </Col>
        <Col md={4}>
          <Skeleton height={90} />
        </Col>
        <Col md={4}>
          <Skeleton height={90} />
        </Col>
      </Row>
    </div>
  );

  return (
    <div style={{ backgroundColor: "#F1F5FF" }}>
      <Navbar />
      <Container fluid className="container dashboard-container pb-5" style={{ paddingTop: "7.5rem" }}>
        {isLoading || streakApiLoading ? (
          <DashboardHeaderSkeleton />
        ) : (
          <DashboardHeader
          handleAnalyseButtonClick={handleAnalyseButtonClick}
            userName={user.username}
            highVolatilityDays={userData.highVolatilityDays}
            weekChange={userData.weekChange}
            marketData={streakData.marketData}
            fetchResilienceData={fetchResilienceData}
          />
        )}

        <Row className="g-3" >
          <Col lg={12}>
            {isLoading || streakApiLoading ? (
              <CardSkeleton height={150} />
            ) : (
              <Card className="h-100 p-2" style={{ borderRadius: "20px", boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)" }}>
                <Card.Body>
                  <ReflectionStreak
                    loading={streakApiLoading}
                    isButtonDisabled={isReflectionButtonDisabled}
                    streakDays={streakData.current_streak}
                    lastDays={streakData.last_recent_days}
                    totalDays={streakData.total_checkin}
                    nextMileStone={streakData.next_streak_milestone}
                    nextReflectionTime={marketMindset.nextReflectionDate}
                  />
                </Card.Body>
              </Card>
            )}
          </Col>

          {/* Reminder component */}
         {nudges && nudges.length > 0 && <Col lg={12}>
            <Reminder cards={nudges} onCancel={updateUserNuges}/>
          </Col>}

          <Col lg={12} id="charts">
            <Row className="g-3">
              <Col md={6}>
                {isLoading || streakApiLoading ? (
                  <CardSkeleton />
                ) : (
                  <Card className="h-100 p-2" style={{ borderRadius: "20px", boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)" }}>
                    <Card.Body >
                      <EmotionalResilienceScore
                        loading={streakApiLoading}
                        averageScore={streakData.avgResilenceScore}
                        score={streakData.resilienceScore}
                        trend={streakData.resilenceTrend}
                        weekChange={streakData.percentageChange}
                      />
                    </Card.Body>
                  </Card>
                )}
              </Col>
              <Col md={6}>
                {isLoading || erScoreApiLoading ? (
                  <CardSkeleton />
                ) : (
                  <Card className="h-100 p-2" style={{ borderRadius: "20px", boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)" }}>
                    <Card.Body>
                      <EmotionalResilienceChart
                        loading={erScoreApiLoading}
                        data={resilienceAnalysisData.result}
                        highestRange={resilienceAnalysisData.highestChange}
                        lowestRange={resilienceAnalysisData.lowestChange}
                        domain={resilienceAnalysisData.domain}
                        scoreDomain={resilienceAnalysisData.scoreDomain}
                        lowestScore={resilienceAnalysisData.lowestScore}
                        highestScore={resilienceAnalysisData.highestScore}
                      />
                    </Card.Body>
                  </Card>
                )}
              </Col>
            </Row>
          </Col>
        </Row>

        <Row className="g-3 mt-0">
          <Col lg={12}>
            <Row className="g-3">
              <Col md={6}>
                {isLoading || erScoreApiLoading ? (
                  <CardSkeleton />
                ) : (
                  <Card className="h-100 p-2" style={{ borderRadius: "20px", boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)" }}>
                    <Card.Body>
                      <MarketEmotionChart
                        loading={erScoreApiLoading}
                        marketEmotionResult={marketEmotionAnalysisData.marketEmotionResult}
                        highestRange={marketEmotionAnalysisData.highestMarketChange}
                        lowestRange={marketEmotionAnalysisData.lowestMarketChange}
                        domain={marketEmotionAnalysisData.marketDomain}
                      />
                    </Card.Body>
                  </Card>
                )}
              </Col>
              <Col md={6}>
                {isLoading || erScoreApiLoading ? (
                  <CardSkeleton />
                ) : (
                  <Card className="h-100 p-2" style={{ borderRadius: "20px", boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)" }}>
                    <Card.Body>
                      <InfluenceFactor loading={erScoreApiLoading} factors={influenceFactorsAnalysisData.factors} />
                    </Card.Body>
                  </Card>
                )}
              </Col>
            </Row>
          </Col>

          <Col lg={12}>
            <Row className="g-3">
              <Col md={6}>
                {isLoading || keyInsightsLoading ? (
                  <CardSkeleton />
                ) : (
                  <Card
                    className="h-100 p-2"
                    style={{
                      borderRadius: "20px",
                      border: "1px solid rgba(13, 15, 23, 0.20)",
                      background: "#F1F5FF",
                      boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)",
                    }}
                  >
                    <Card.Body>
                      <KeyInsights loading={keyInsightsLoading} insights={keyInsights} isButtonDisabled={isReflectionButtonDisabled} />
                    </Card.Body>
                  </Card>
                )}
              </Col>
              <Col md={6}>
                {isLoading || notesApiLoading ? (
                  <CardSkeleton />
                ) : (
                  <Card
                    className="h-100 p-2"
                    style={{
                      borderRadius: "20px",
                      border: "1px solid rgba(13, 15, 23, 0.20)",
                      background: "#F1F5FF",
                      boxShadow: "0 2px 4px rgba(40, 81, 206, 0.08)",
                    }}
                  >
                    <Card.Body>
                      <RecentNotes loading={notesApiLoading} notes={noteAndInsights.notes} />
                    </Card.Body>
                  </Card>
                )}
              </Col>
            </Row>
          </Col>
        </Row>

        <Row className="mt-4">
          <Col>{isLoading ? <CardSkeleton height={100} /> : <EducationalContent courseData={noteAndInsights.recommended_course} />}</Col>
        </Row>

        <Row className="mt-5">
          <Col>
            <Disclaimer />
          </Col>
        </Row>
      </Container>
      <CheckInModal show={showCheckin} handleClose={()=>{setShowCheckin(false)} } handleCheckIn={()=>{navigate("/investor-reflection")}} />
    </div>
  );
};

export default Dashboard;

// File: types/dashboard.ts
export interface ResilienceAnalysisResult {
  date: string;
  score: number;
  market: number;
}

export interface ResilienceAnalysisData {
  result: ResilienceAnalysisResult[];
  domain: number[];
  lowestChange: number;
  highestChange: number;
  filteredDates: string[];
  firstCheckInDate: string;
  scoreDomain: number[];
  lowestScore: number;
  highestScore: number;
}

export interface MarketEmotionResult {
  date: string;
  emotion: string;
  market: number;
  score: number;
}

export interface MarketEmotionData {
  marketEmotionResult: MarketEmotionResult[];
  marketDomain: number[];
  lowestMarketChange: number;
  highestMarketChange: number;
  filteredMindsetRecordDates: string[];
}

export interface influenceFactor {
  factor: string;
  count: number;
  percentage: number;
  commonEmotions: string[];
}

export interface InfluenceEmotion {
  emotion: string;
  count: number;
}

export interface InfluenceFactorsAnalysisData {
  factors: influenceFactor[];
}

export interface MarketAnalysisData {
  resilienceAnalysisData: ResilienceAnalysisData;
  marketEmotionData: MarketEmotionData;
  influenceFactorsAnalysisData: InfluenceFactorsAnalysisData;
}

export interface courseData {
  url: string;
  imgAlt: "card-img";
  slug: string;
  title: string;
  description: string;
  read_minutes: string;
}
export interface notesAndInsights {
  insights: [];
  notes: [];
  recommended_course: courseData[];
}
