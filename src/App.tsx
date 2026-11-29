import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Blogs from "./pages/Blogs";
import Blog from "./pages/Blog";
import EducationalLibrary from "./pages/EducationalLibrary";
import Modules from "./pages/Modules";
import { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/common/ScrollToTop";
import EducationContent from "./pages/EducationContent";
import PageNotFound from "./pages/404";
import ErrorBoundary from "./components/common/ErrorBoundary";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import SignIn from "./pages/SignIn";
import LoginRedirect from "./utils/LoginRedirect";
// import { useUser } from "./context/useUser";
import SignUp from "./pages/SignUp";
import { NavigationProvider } from "./utils/historyRouter";
import PublicRoute from "./utils/publicRoutes";
import useRestApi from "./utils/hooks/useRestAPIHook";
import { useUser } from "./context/useUser";
import { logError } from "./utils/logging";
import { endpoints } from "./utils/endpoints";
import InvestorReflection from "./pages/InvestorReflection";
import ReflectionPrivateRoute from "./utils/reflectionPrivateRoute";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import InvestorProfileModal from "./components/investor-reflection/InvestorProfileModal";
// import {  } from "./context/userContext";import InvestorReflection from "./pages/InvestorReflection";
import 'react-datepicker/dist/react-datepicker.css';
import LoadingScreen from "./pages/LoadingScreen";

function App() {
  const { user, updateUser } = useUser();
  const [showOnboardingFlag,setShowOnboardingFlag] = useState(false);
  const { makeApiCall } = useRestApi();

  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in milliseconds
      once: true, // Whether animation should happen only once
    });
  }, []);

  async function fetchUserData() {
    // Check if user data is already in context
    if(user && user.isLoggedIn)
    {
      return;
    }
  
    // Fetch user data if not present in context
    const token = localStorage.getItem("jwt");
    if (token) {
      try {
        updateUser({
          isLoading:true
        })
        const response = await makeApiCall(
          endpoints.getUserByToken,
          undefined,
          {
            Authorization: `Bearer ${token}`,
          }
        );
        const res = response.user  ?? null
        console.log("user res",res);
        updateUser({
          ...res,
          jwt: token,
          isLoading:false,
        }); // Use updateUser to update the context with fetched data
        // }
      } catch (error) {
        console.error("Error fetching user data:", error);
        logError(
          `Error fetching user data : ${error}`,
          "Navbar.tsx",
          "fetchUserData"
        );
        updateUser({
          isLoading:false
        });
      }
    }
    
  }
  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(()=>{

    if(!user.onboarding_complete)
    {
          setShowOnboardingFlag(true);
          return;
    }else
    {
      setShowOnboardingFlag(false);
    }
  },[user.onboarding_complete]);

  return (
    <ErrorBoundary>
      <SkeletonTheme baseColor="#E9E9E9">
        <Toaster
          containerStyle={{ fontSize: "0.9rem", fontWeight: "normal" }}
          position="top-center"
          toastOptions={{ duration: 2000 }}
        ></Toaster>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={localStorage.getItem("jwt") ? ( <Navigate to="/dashboard" />):
              <LandingPage />
            } />
        <Route path="/home" element={
            localStorage.getItem("jwt") ? (
              <LandingPage />
            ) : (
              <Navigate to="/" />
            )
          } ></Route>

          <Route path="/dashboard" element={
            localStorage.getItem("jwt") ? (
              <Dashboard userData={{
                name: user.username,
                highVolatilityDays: 0,
                weekChange: 0,
              }} />
            ) : (
              <Navigate to="/sign-in" />
            )
          } />

          <Route path="/library" element={<EducationalLibrary />} />
          <Route path="/library/:moduleSlug" element={<Modules />} />
          <Route path="/blogs" element={<Blogs />} />

          <Route
            path="/sign-in"
            element={
              <NavigationProvider>
                <PublicRoute>
                  <SignIn />
                </PublicRoute>
              </NavigationProvider>
            }
          />
          <Route
            path="/sign-up"
            element={
              <NavigationProvider>
                <PublicRoute>
                  <SignUp />
                </PublicRoute>
              </NavigationProvider>
            }
          />
          <Route
            path="/connect/:providerName/redirect"
            element={
              <PublicRoute>
                <LoginRedirect />
              </PublicRoute>
            }
          />

            <Route path="/blogs/:slug" element={<Blog />} />
            <Route path="/library/:moduleSlug/:slug" element={<EducationContent />} />
            <Route path="/*" element={<PageNotFound />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/forwarding" element={<LoadingScreen/>}/>
          <Route path="/investor-reflection" element={<ReflectionPrivateRoute><InvestorReflection /></ReflectionPrivateRoute>} />
         
            <Route path="/profile" element={localStorage.getItem("jwt") ? (
              <Profile />
            ) : (
              <Navigate to="/sign-in" />
            )} />
        
          </Routes>
      <InvestorProfileModal show={showOnboardingFlag} onHide={()=>{setShowOnboardingFlag(false)}} />
      </SkeletonTheme>
    </ErrorBoundary>
  );
}

export default App;
