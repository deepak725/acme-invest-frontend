import React from "react";
import logo from "../../public/images/logo/acme-invest-logo.svg";
import google from "../../public/icons/google-icon.png";
import toast from "react-hot-toast";
import OTPBox from "../components/common/OTP";
import { endpoints } from "../utils/endpoints";
import useRestApi from "../utils/hooks/useRestAPIHook";
import { AxiosError } from "axios";
import { logError, logSevereError, logValidationError } from "../utils/logging";
const SignIn = () => {
  const [googleLoading] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [openOTP, setOpenOTP] = React.useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [errors, setErrors] = React.useState({ email: "" });

  const { loading, makeApiCall } = useRestApi();
  // Check availability of Google connect endpoint
  const checkBackendAvailability = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/health`, { method: "HEAD" });
      return response.ok;
    } catch (err) {
      logSevereError("Backend unavailable", "SignIn.tsx", "checkBackendAvailability", err);
      console.error("Backend unavailable:", err);
      return false;
    }
  };

  const handleGoogleSignIn = async () => {
    //required this step in google sign in as it wont be hitting api instead redirecting to some other page receive from backend.
    const isAvailable = await checkBackendAvailability();
    if (!isAvailable) {
      toast.error("Google sign-in is temporarily unavailable.");
      return;
    }

    // Proceed with your sign-in logic if backend is available
    window.location.href = `${backendUrl}/api/connect/google`;
  };

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErr: typeof errors = { email: "" };
    try {
      await makeApiCall(endpoints.login, { identifier: email });
      setOpenOTP(true);
    } catch (err) {
      if (err instanceof AxiosError) {
        console.error("Axios error:", err.response?.data || err.message);
        const errMesssage = err.response?.data?.error?.message;
        if (errMesssage) {
          if (String(errMesssage).toLowerCase().includes("email")) {
            newErr.email = "Email not found. Please register to continue.";
          }
          logValidationError(`Validation error while signin. err: ${errMesssage}`, "SignIn.tsx", "handleSignIn");
          toast.error("Something went wrong while sign-in! Please try again later", { duration: 4000 });
        }
      } else {
        console.error("Something went wrong!", err);
        logError(`Login issue is faced by user. err : ${err} , user : ${{ data: { identifier: email } }}`, "SignIn.tsx", "handleSignIn");
        toast.error("Something went wrong while sign-in! Please try again later", { duration: 4000 });
      }
      setErrors(newErr);
    }
  };
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  return (
    <>
      <section
        style={{
          display: "flex",
          height: "100vh",
          width: "100%",
        }}
      >
        {/* Left Side: Sign-in */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "2rem",
            backgroundColor: "#fff",
          }}
        >
          {!openOTP ? (
            <div style={{ width: "100%", maxWidth: "400px", textAlign: "center" }}>
              <a href="/">
                <img src={logo} alt="Acme Invest Logo" style={{ maxWidth: "170px", height: "auto", marginBottom: "1.5rem" }} />
              </a>
              <h2 className="fw-bold mb-2">Sign In</h2>
              <p className="text-muted mb-4">Suspendisse magna bibendum amet iaculis augue enim scelerisque sed ut.</p>
              <button
                onClick={handleGoogleSignIn}
                className="d-flex align-items-center justify-content-center w-100 p-2 mb-3 border rounded"
                style={{ backgroundColor: "white", color: "black" }}
                disabled={loading || googleLoading}
              >
                {googleLoading ? (
                  <div className="spinner-border text-primary" style={{ width: "24px", height: "24px" }} role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                ) : (
                  <>
                    <img src={google} alt="Google Icon" className="me-2" />
                    Sign in with Google
                  </>
                )}
              </button>
              <p className="pt-2">OR</p>
              <form onSubmit={handleSignIn} className="d-flex flex-column gap-3">
                <input
                  type={"email"}
                  className={` w-100 signin-email-field ${errors.email ? "is-invalid" : ""}`}
                  value={email}
                  placeholder="Enter your email"
                  onChange={handleEmailChange}
                  required
                />
                {errors.email && <div className="text-danger ">{errors.email}</div>}

                <button className="btn btn-primary w-100" disabled={loading || googleLoading}>
                  {loading ? (
                    <div className="spinner-border text-primary" style={{ width: "24px", height: "24px" }} role="status"></div>
                  ) : (
                    <>Continue with Email</>
                  )}
                </button>
              </form>
              <br />
              <p className="text-muted" style={{ fontSize: "1rem" }}>
                Don't have an account ?{" "}
                <a style={{ textDecoration: "underline", color: "#2851ce", fontWeight: "bold", cursor: "pointer" }} href="/sign-up">
                  Sign Up
                </a>
              </p>
            </div>
          ) : (
            <OTPBox fromRegister={false} email={email} />
          )}
        </div>

        {/* Right Side: How It Works */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "2rem",
            backgroundColor: "#F1F5FF",
            color: "#0D0F17",
          }}
          className="d-none d-md-flex p-2 p-md-3 p-lg-4"
        >
          <div className="p-4">
            <h2 className="mb-3 mb-md-4 mb-lg-5 fw-bold fs-1">How It Works</h2>
            <div className="d-flex align-items-center mb-2 mb-md-3 mb-lg-4">
              <div className="me-4" style={{ width: "80px", height: "80px" }}>
                <div
                  className="rounded-circle bg-opacity-10 d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px", backgroundColor: "rgba(40, 81, 206, 0.1)" }}
                >
                  <i className="bi bi-clipboard2-heart fs-3" style={{ color: "rgba(40, 81, 206, 1)" }}></i>
                </div>
              </div>
              <div>
                <h3 className="fs-5 fw-bold">Track Your Emotions</h3>
                <p>Log your daily trading mood and decisions. Understand your emotional patterns.</p>
              </div>
            </div>

            <div className="d-flex align-items-center mb-2 mb-md-3 mb-lg-4">
              <div className="me-4" style={{ width: "80px", height: "80px" }}>
                <div
                  className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px", backgroundColor: "rgba(0, 179, 134, 0.10)" }}
                >
                  <i className="bi bi-bullseye text-success fs-3"></i>
                </div>
              </div>
              <div>
                <h3 className="fs-5 fw-bold">Get Smart Insights</h3>
                <p>Receive personalized insights about your trading behavior and decision patterns.</p>
              </div>
            </div>

            <div className="d-flex align-items-center">
              <div className="me-4" style={{ width: "80px", height: "80px" }}>
                <div
                  className="rounded-circle bg-danger bg-opacity-10 d-flex align-items-center justify-content-center"
                  style={{ width: "60px", height: "60px" }}
                >
                  <i className="bi bi-graph-up-arrow text-danger fs-3"></i>
                </div>
              </div>
              <div>
                <h3 className="fs-5 fw-bold">Improve Performance</h3>
                <p>Learn from your patterns and make better trading decisions over time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default SignIn;
