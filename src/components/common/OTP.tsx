import React, { useState, useEffect } from 'react'
import logo from "../../../public/images/logo/acme-invest-logo.svg";
import useRestApi from '../../utils/hooks/useRestAPIHook';
import { endpoints } from '../../utils/endpoints';
import toast from 'react-hot-toast';
import { useUser } from '../../context/useUser';
import { AxiosError } from 'axios';
import { logError, logInfo, logValidationError } from '../../utils/logging';
import { useNavigate } from 'react-router-dom';
import { setToken } from '../../utils/authToken';

interface OTPBoxProps {
    email: string;
    fromRegister: boolean;
}

const OTPBox: React.FC<OTPBoxProps> = ({ email,fromRegister }) => {

    const { makeApiCall, loading } = useRestApi();
    const [code, setCode] = useState('');
    const [timer, setTimer] = useState(30);
    const [errors, setErrors] = React.useState({ code: '' });
    const [canResendOtp, setCanResendOTP] = useState(true);
    const { updateUser } = useUser();
    const navigate = useNavigate();
    useEffect(() => {
        // Countdown timer logic
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(prevTimer => prevTimer - 1);
            }, 1000);

            return () => clearInterval(interval); // Cleanup interval on unmount or when timer ends
        } else {
            // Allow resend when timer reaches 0
        }
    }, [timer]);

    const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCode(e.target.value);
        setErrors((prevErrors) => ({ ...prevErrors, code: '' }));
    };

    const handleSubmitOTP = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const newErrors: typeof errors = {
            code: ''
        };
        try {
            const res = await makeApiCall(endpoints.verifyCode, { "email": email, "code": code,"register":fromRegister });
            setToken(res?.jwt);
            updateUser({
                email: res?.user.email,
                picture: res?.user.picture,
                id: res?.user.id,
                isLoggedIn: true,
                authStatus:"loggedIn",
                username: res?.user.username,
                jwt:res?.jwt
            })
            //TODO: navigate to exact page left from.
            if (window.history.length > 1) {
                if (window.location.href.includes('sign-up')) {
                    navigate("/");
                } else {
                    navigate("/"); // equivalent to window.history.go(-1)
                }
            }

            if(fromRegister)
            {
                toast.success("You're all set!", { duration: 4000 });
            }else
            {
                toast.success("Logged in successfully!", { duration: 4000 });
            }
            
            logInfo(`User ${res?.user.id} logged In successfully`,'OTP.tsx','handleSubmitOTP');
        } catch (err) {
            console.error("Something went wrong!");
            if (err instanceof AxiosError) {
                const errMesssage = err.response?.data?.error?.name
                if (errMesssage) {
                    if (String(errMesssage)) {
                        newErrors.code = 'Invalid or expired OTP';
                        logValidationError(`Invalid or expired OTP for user details : ${{"data":{ "email": email, "code": code}}}`,'OTP.tsx','handleSubmitOTP');
                    }
                    setErrors(newErrors);
                    return;
                }
                toast.error("Something went wrong while validating OTP! please try again later.", { duration: 4000 });
            }
            else {
                toast.error("Something went wrong while validating OTP! please try again later.", { duration: 4000 });
                logError(`Something went wrong while validating OTP. Error : ${err} for user details : ${({"data":{ "email": email, "code": code}})}`,'OTP.tsx','handleSubmitOTP');
            }
            
            
        }
    }

    const handleResendOTP = async (e: React.MouseEvent<HTMLSpanElement>) => {
        e.preventDefault()
        try {
            await makeApiCall(endpoints.resendCode, { "email": email });
            toast.success("OTP has been resent successfully!")
            setCanResendOTP(false);
            logInfo(`OTP sent successfully for ${{"data":{ "email": email}}}`,'OTP.tsx','handleResendOTP');
        } catch (err) {
            console.error("Something went wrong!");
            logError(`Something went wrong while sending OTP for ${{"data":{ "email": email}}}`,'OTP.tsx','handleResendOTP')
            toast.error("Something went wrong while sending OTP.",{duration:4000});
        }
    }

    return (
        <div className="card sign-in-card  shadow-lg m-4 text-center"
            data-aos="fade-down"
            style={{ borderRadius: '12px', placeItems: 'center' }}>
            <br />
            <a href='/'><img src={logo} alt="Acme Invest Logo" className="pb-4 card-img-top" style={{ maxWidth: '170px', height: 'auto' }} /></a>
            <h2 className="h3 text sign-in-text fw-bold" >OTP</h2>
            <p className="text-muted " style={{ fontSize: '1rem', maxWidth: '80%' }}>
                An OTP has been sent to your email: {<b>{email}</b>}.Please enter it below to verify.
            </p>
            <p className="text-muted" style={{ fontSize: '1rem', maxWidth: '80%' }}>
                {timer > 0
                    ? `Didn't get the OTP? Please wait ${timer} seconds.`
                    : `Didn't get the OTP? You can resend it now.`}
                {canResendOtp && timer === 0 && !loading && (
                    <span
                        onClick={handleResendOTP}
                        className="btn btn-link"
                        style={{ fontSize: '1rem', "color": "#2851ce", textDecoration: 'underline' }}
                    >
                        Resend OTP
                    </span>
                )}
            </p>

            <form onSubmit={handleSubmitOTP} className='d-flex flex-column align-items-center justify-content-center sign-in-form '>
                <div className='w-100 mb-3'>
                    <input type={"text"} className={`w-100 signin-email-field ${errors.code ? 'is-invalid' : ''}`} placeholder='Enter your OTP' maxLength={6} value={code} onChange={handleCodeChange} required />
                    {errors.code && <div className="text-danger">{errors.code}</div>}
                </div>
                <button type='submit' className='p-2 signin-email-btn' style={{ width: "100%" }}>{loading ?
                    <div className="spinner-border text-primary" style={{ width: '24px', height: '24px' }} role="status" >
                    </div>
                    : <>Submit</>}
                </button>

            </form>
            <br />
        </div>
    )
}

export default OTPBox