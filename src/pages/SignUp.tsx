import React from "react";
import logo from "../../public/images/logo/acme-invest-logo.svg";
import google from "../../public/icons/google-icon.png";
import toast from "react-hot-toast";
import OTPBox from "../components/common/OTP";
import useRestApi from "../utils/hooks/useRestAPIHook";
import { endpoints } from "../utils/endpoints";
import { AxiosError } from "axios";
import { logError, logValidationError } from "../utils/logging";
const SignUp = () => {
  // const [loading, setLoading] = React.useState(false);
  const [openOTP, setOpenOTP] = React.useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [errors, setErrors] = React.useState({ username: "", email: "" });
  const [email, setEmail] = React.useState("");
  const [username, setUsername] = React.useState("");
  const { makeApiCall, loading } = useRestApi();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setErrors((prevErrors) => ({ ...prevErrors, email: "" }));
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    setErrors((prevErrors) => ({ ...prevErrors, username: "" }));
  };

  // Check availability of Google connect endpoint
  const checkBackendAvailability = async () => {
    try {
      const response = await fetch(`${backendUrl}/api/health`, { method: "HEAD" });
      return response.ok;
    } catch (err) {
      console.error("Backend unavailable:", err);
      logError("Backend unavailable", "SignIn.tsx", "checkBackendAvailability", err);
      return false;
    }
  };

  const handleGoogleSignUp = async () => {
    //required this step in google sign in as it wont be hitting api instead redirecting to some other page receive from backend.
    const isAvailable = await checkBackendAvailability();
    if (!isAvailable) {
      toast.error("Login/signup is temporarily unavailable.");
      return;
    }

    // Proceed with your sign-in logic if backend is available
    window.location.href = `${backendUrl}/api/connect/google`;
  };

  const handlSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: typeof errors = {
      email: "",
      username: "",
    };
    try {
      await makeApiCall(endpoints.register, { email: email, username: username });
      setOpenOTP(true);
    } catch (err) {
      console.error("Something went wrong!");
      if (err instanceof AxiosError) {
        const errMesssage = err.response?.data?.error?.message;
        if (errMesssage) {
          if (String(errMesssage).toLowerCase().includes("email")) {
            newErrors.email = errMesssage;
          } else if (String(errMesssage).toLowerCase().includes("username")) {
            newErrors.username = errMesssage;
          }
          logValidationError(`Validation error while sign up. err: ${errMesssage} , email:${email}`, "SignUp.tsx", "handleSignUp");
        }
        // toast.error("Something went wrong while signup. please try agian later!", { duration: 3000 });
      } else {
        toast.error("Something went wrong while signup. please try agian later!", { duration: 3000 });
        logError(`Something went wrong while signup. err : ${errors} , email: ${{ data: { identifier: email } }}`, "SignUp.tsx", "handleSignUp");
      }
      toast.error("Something went wrong while signup. please try agian later!", { duration: 3000 });
      setErrors(newErrors);
    }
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
        {/* Left Side: Sign-up form */}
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
              <h2 className="fw-bold mb-2">Sign Up</h2>
              <p className="text-muted mb-4">Connect quickly and securely to access your personalized features.</p>
              <button
                onClick={handleGoogleSignUp}
                className="d-flex align-items-center justify-content-center w-100 p-2 mb-3 border rounded"
                style={{ backgroundColor: "white", color: "black" }}
                disabled={loading}
              >
                <img src={google} alt="Google Icon" className="me-2" />
                Sign up with Google
              </button>
              <p className="pt-2">OR</p>
              <form onSubmit={handlSignUp} className="d-flex flex-column gap-3 mt-2">
                <input
                  type={"text"}
                  className={` w-100 signin-email-field ${errors.username ? "is-invalid" : ""}`}
                  placeholder="Enter your name"
                  value={username}
                  onChange={handleUsernameChange}
                  required
                />
                {errors.username && <div className="text-danger">{errors.username}</div>}

                <input
                  type={"email"}
                  className={` w-100 signin-email-field ${errors.email ? "is-invalid" : ""}`}
                  value={email}
                  placeholder="Enter your email"
                  onChange={handleEmailChange}
                  required
                />
                {errors.email && <div className="text-danger ">{errors.email}</div>}
                <button className="btn btn-primary w-100" disabled={loading}>
                  {loading ? (
                    <div className="spinner-border text-light" style={{ width: "24px", height: "24px" }} role="status" />
                  ) : (
                    "Continue with Email"
                  )}
                </button>
              </form>
              <p className="text-muted mt-4">
                Already have an account?{" "}
                <a href="/sign-in" style={{ textDecoration: "underline", color: "#2851ce", fontWeight: "bold" }}>
                  Sign In
                </a>
              </p>
              <p className="text-muted" style={{ fontSize: "0.9rem" }}>
                By signing up, you agree to our{" "}
                <a href="/terms-of-service" style={{ textDecoration: "underline", color: "#2851ce", fontWeight: "bold" }}>
                  terms
                </a>{" "}
                and{" "}
                <a href="/privacy-policy" style={{ textDecoration: "underline", color: "#2851ce", fontWeight: "bold" }}>
                  policies
                </a>
                .
              </p>
            </div>
          ) : (
            <OTPBox fromRegister={true} email={email} />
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

export default SignUp;
