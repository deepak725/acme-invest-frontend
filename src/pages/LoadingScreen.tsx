import React, { useEffect } from 'react';
import { useMarketMindsetRecord } from '../context/useMarketMindsetRecord';
import useRestApi from '../utils/hooks/useRestAPIHook';
import { endpoints } from '../utils/endpoints';
import { logError } from '../utils/logging';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUser } from '../context/useUser';
import { setToken } from '../utils/authToken';
interface LoadingScreenProps {
  message?: string;
}


const LoadingScreen: React.FC<LoadingScreenProps> = ({
  message = 'Don’t chase yesterday’s winners. Momentum fades, fundamentals don’t.'
}) => {
  // Define styles as objects
  const styles = {
    loadingScreen: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: '#F1F5FF',
      zIndex: 9999,
    },
    spinner: {
      color: '#2851CE',
      width: '3rem',
      height: '3rem',
    },
    loadingText: {
      fontSize: '1.2rem',
      color: '#2851CE',
      fontWeight: 500,
      marginTop: '10px',
    },
    loadingContent: {
      padding: '20px',
      borderRadius: '8px',
      maxWidth: '90%',
      animation: 'pulse 1.5s infinite ease-in-out',
    },
  };

  // Add keyframes animation to document if it doesn't exist yet
  React.useEffect(() => {
    if (!document.getElementById('loading-keyframes')) {
      const style = document.createElement('style');
      style.id = 'loading-keyframes';
      style.innerHTML = `
        @keyframes pulse {
          0% { opacity: 0.8; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1); }
          100% { opacity: 0.8; transform: scale(0.95); }
        }
      `;
      document.head.appendChild(style);

      // Clean up on unmount
      return () => {
        const element = document.getElementById('loading-keyframes');
        if (element) element.remove();
      };
    }
  }, []);

  const { updateMarketMindsetRecord } = useMarketMindsetRecord();
  const { makeApiCall } = useRestApi();
  const navigate = useNavigate();
  const [emailParams] = useSearchParams();

  const {updateUser} = useUser();

  const startSession = (token:string)=>{
    setToken(token);
    updateUser({authStatus:"checking"});
  }
  
  useEffect(() => {
    const emailParam = emailParams.get('email');
    const token = emailParams.get('token');
    const blog_slug = emailParams.get('blog_slug');
    const course_slug = emailParams.get('course_slug');
    const profile = emailParams.get('profile');
    const dashboard = emailParams.get('dashboard');
    if (emailParam && token) {
      fetchReflectionId(emailParam, token);
    }else if (blog_slug && token) {
      try {
        startSession(token);
        navigate(`/blogs/${blog_slug}`)
      } catch (error) {
        navigate(`/blogs/${blog_slug}`);
      }
    }else if (blog_slug) {
      navigate(`/blogs/${blog_slug}`);
    }else if (course_slug && token) {
      try {
        startSession(token);
        navigate(`/library/${course_slug}`)
      } catch (error) {
        navigate(`/library/${course_slug}`)
      }
    }else if (course_slug) {
      navigate(`/library/${course_slug}`)
    }else if(dashboard && token){
      try {
        startSession(token);
        navigate(`/dashboard`)
      } catch (error) {
        navigate(`/dashboard`);
      }
    }  else if (profile && token) {
      try {
        startSession(token);
        navigate(`/profile`)
      } catch (error) {
        navigate(`/profile`);
      }
    }else {
      navigate("/")
    }
  }, [emailParams]);

  async function fetchReflectionId(email: string, token: string | null) {
    if(token) startSession(token);
    if (token && email) {
      try {
        const response: any = await makeApiCall(
          endpoints.getReflection,
          {
            email: email,
            tenant_id: import.meta.env.VITE_TENANT_ID,
          },
          {
            Authorization: `Bearer ${token}`,
          }
        );
        console.log("response", response);
        if (response
          && response.investor_market_mindset_record
          && response.investor_market_mindset_record.id
          && response.investor_market_mindset_record.id !== ""
          && response.investor_market_mindset_record.status
          && String(response.investor_market_mindset_record.start).toLowerCase() !== 'done'
        ) {
          updateMarketMindsetRecord({ id: response.investor_market_mindset_record.id, status: response.investor_market_mindset_record.status });
          setTimeout(() => { navigate("/investor-reflection") }, 2000)
        } else {
          navigate("/");
        }
      } catch (error) {
        console.error("Error fetching reflection id:", error);
        logError(`Error fetching user id : ${error}`, "investorReflection.tsx", "fetchReflectionId");
        navigate("/");
      }
    } else {
      navigate("/");
    }
  }
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={styles.loadingScreen}
    >
      <div
        className="text-center"
        style={styles.loadingContent}
      >
        <div className="d-flex justify-content-center mb-3">
          <div
            className="spinner-border"
            style={styles.spinner}
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
        <p style={styles.loadingText}>{message}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;