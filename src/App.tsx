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
import ProtectedRoute from "./utils/protectedRoutes";
import {clearToken,getToken,isTokenExpired} from './utils/authToken';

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
    const token = getToken();
    if(!token || isTokenExpired(token))
    {
      clearToken();
      updateUser({authStatus:'loggedOut'});
      return;
    }
    
    try {
      const response = await makeApiCall(endpoints.getUserByToken,undefined,{
        Authorization:`Bearer ${token}`,
      });
      updateUser({...response.user,jwt:token,authStatus:"loggedIn"});
    } catch (error) {
      logError(`Error while fetching user data:${error}`,"App.tsx","fetchUserData");
      clearToken();
      updateUser({authStatus:"loggedOut"});
    }
  }
  useEffect(() => {
      if(user.authStatus === "checking")
      {
        fetchUserData();
      }
  }, [user.authStatus]);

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
          <Route path="/" element={user.authStatus === "loggedIn" ? ( <Navigate to="/dashboard" />):
              <LandingPage />
            } />
        <Route path="/home" element={
             <ProtectedRoute>
              <LandingPage/>
             </ProtectedRoute>
          } ></Route>

          <Route path="/dashboard" element={
           <ProtectedRoute>
              <Dashboard userData={{
                name: user.username,
                highVolatilityDays: 0,
                weekChange: 0,
              }} />
           </ProtectedRoute>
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
         
            <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile></Profile>
                </ProtectedRoute>
             }></Route>
          </Routes>
      <InvestorProfileModal show={showOnboardingFlag} onHide={()=>{setShowOnboardingFlag(false)}} />
      </SkeletonTheme>
    </ErrorBoundary>
  );
}

export default App;
