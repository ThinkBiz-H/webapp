import { useEffect, useRef, useState } from "react";
import {
  FaArrowLeft,
  FaTimes,
  FaMobileAlt,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { sendOtp, verifyOtp } from "../services/authService";

export default function LoginModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  const [step, setStep] = useState("mobile");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);

  const input1 = useRef(null);
  const input2 = useRef(null);
  const input3 = useRef(null);
  const input4 = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // ===========================
  // SEND OTP
  // ===========================
  const handleContinue = async () => {
    if (mobile.length !== 10) {
      alert("Enter Valid Mobile Number");
      return;
    }

    try {
      setLoading(true);

      const res = await sendOtp(mobile);

      console.log("SEND OTP =>", res);

      if (res.result === "true" || res.Result === "true") {
        setStep("otp");

        setTimeout(() => {
          input1.current?.focus();
        }, 200);
      } else {
        alert(res.responseMsg || res.ResponseMsg);
      }
    } catch (err) {
      console.log(err);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // OTP INPUT
  // ===========================
  const moveNext = (e, next) => {
    e.target.value = e.target.value.replace(/\D/g, "");

    if (e.target.value.length === 1 && next) {
      next.current.focus();
    }
  };

  const movePrev = (e, prev) => {
    if (e.key === "Backspace" && e.target.value === "" && prev) {
      prev.current.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    const otp = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);

    if (otp[0]) input1.current.value = otp[0];
    if (otp[1]) input2.current.value = otp[1];
    if (otp[2]) input3.current.value = otp[2];
    if (otp[3]) input4.current.value = otp[3];
  };

  // ===========================
  // VERIFY OTP
  // ===========================
  const handleVerify = async () => {
    const otp =
      input1.current.value +
      input2.current.value +
      input3.current.value +
      input4.current.value;

    if (otp.length !== 4) {
      alert("Enter Complete OTP");
      return;
    }

    try {
      setLoading(true);

      const res = await verifyOtp(mobile, otp);

      console.log("VERIFY OTP =>", res);

      if (res.result === "true" || res.Result === "true") {
        const user = res.user || res.UserLogin;

        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
        }

        alert(res.responseMsg || res.ResponseMsg);

        setStep("mobile");
        setMobile("");

        input1.current.value = "";
        input2.current.value = "";
        input3.current.value = "";
        input4.current.value = "";

        onClose();

        navigate("/account", {
          replace: true,
        });
      } else {
        alert(res.responseMsg || res.ResponseMsg);
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // RESEND OTP
  // ===========================
  const resendOtp = async () => {
    try {
      const res = await sendOtp(mobile);

      alert(res.responseMsg || res.ResponseMsg);
    } catch (err) {
      alert("Unable to resend OTP");
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-md z-[999] transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="fixed inset-x-0 bottom-0 flex items-end justify-center z-[1000] pointer-events-none">
        <div className="w-full max-w-[440px] pointer-events-auto">
          <div className="bg-white rounded-t-[32px] shadow-2xl transform transition-all duration-300 animate-slideUp">
            <div className="relative px-6 pt-6 pb-8">
              {/* Drag Handle */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-[#E5E7EB] rounded-full"></div>

              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={() => {
                    if (step === "otp") {
                      setStep("mobile");

                      input1.current.value = "";
                      input2.current.value = "";
                      input3.current.value = "";
                      input4.current.value = "";
                    } else {
                      onClose();
                    }
                  }}
                  className="w-12 h-12 rounded-full bg-[#FFF8FA] text-[#6B7280] hover:bg-[#FFE5EC] hover:text-[#FF4D6D] transition-all duration-300 flex items-center justify-center hover:scale-105 active:scale-95"
                >
                  {step === "otp" ? (
                    <FaArrowLeft className="text-lg" />
                  ) : (
                    <FaTimes className="text-lg" />
                  )}
                </button>

                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-[#FF4D6D]/20 to-[#FF85A2]/20 rounded-full blur-2xl"></div>
                  <img
                    src="/logo.png"
                    alt="Glamer Ride"
                    className="h-10 relative"
                  />
                </div>

                <div className="w-12"></div>
              </div>

              {/* MOBILE SCREEN */}
              {step === "mobile" ? (
                <div className="space-y-8">
                  {/* Hero Section */}
                  <div className="text-center space-y-3">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF4D6D] to-[#FF85A2] shadow-lg shadow-[#FF4D6D]/20">
                      <FaMobileAlt className="text-3xl text-white" />
                    </div>
                    <h2 className="text-[28px] font-bold text-[#111827] tracking-tight">
                      Welcome to Glamer Ride
                    </h2>
                    <p className="text-[#6B7280] text-sm max-w-xs mx-auto">
                      Log in or create your account to book premium beauty
                      services
                    </p>
                  </div>

                  {/* Mobile Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#6B7280] uppercase tracking-wider">
                      Mobile Number
                    </label>
                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 blur-sm"></div>
                      <div className="relative flex items-center bg-white border-2 border-[#F1F5F9] group-focus-within:border-[#FF4D6D] rounded-2xl overflow-hidden transition-all duration-300">
                        <div className="px-4 py-4 border-r-2 border-[#F1F5F9] bg-[#FFF8FA] text-[#111827] font-medium text-sm min-w-[52px] text-center">
                          +91
                        </div>
                        <input
                          type="tel"
                          maxLength={10}
                          value={mobile}
                          onChange={(e) =>
                            setMobile(e.target.value.replace(/\D/g, ""))
                          }
                          placeholder="Enter mobile number"
                          className="flex-1 px-4 py-4 outline-none text-[#111827] placeholder:text-[#9CA3AF] text-base bg-transparent"
                        />
                      </div>
                    </div>
                    <p className="text-xs text-[#9CA3AF] px-1">
                      We'll send you a verification code
                    </p>
                  </div>

                  {/* Continue Button */}
                  <button
                    onClick={handleContinue}
                    disabled={loading}
                    className="relative w-full overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl transition-transform duration-300 group-hover:scale-[1.02] group-active:scale-[0.98]"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
                    <div className="relative flex items-center justify-center h-14 px-6 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl text-white font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed">
                      {loading ? (
                        <div className="flex items-center gap-3">
                          <svg
                            className="animate-spin h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Sending OTP...
                        </div>
                      ) : (
                        "Continue"
                      )}
                    </div>
                  </button>
                </div>
              ) : (
                /* OTP SCREEN */
                <div className="space-y-8">
                  {/* OTP Hero */}
                  <div className="text-center space-y-3">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#34D399] shadow-lg shadow-[#10B981]/20">
                      <FaShieldAlt className="text-3xl text-white" />
                    </div>
                    <h2 className="text-[28px] font-bold text-[#111827] tracking-tight">
                      Verify OTP
                    </h2>
                    <p className="text-[#6B7280] text-sm">
                      Enter the 4-digit code sent to
                    </p>
                    <p className="text-[#111827] font-semibold text-lg">
                      +91 {mobile}
                    </p>
                  </div>

                  {/* OTP Inputs */}
                  <div className="flex justify-center gap-3">
                    {[input1, input2, input3, input4].map((ref, index) => (
                      <div key={index} className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl opacity-0 focus-within:opacity-100 transition-opacity duration-300 blur-sm"></div>
                        <input
                          ref={ref}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          onPaste={index === 0 ? handlePaste : undefined}
                          onChange={(e) => {
                            const nextRefs = [input2, input3, input4, null];
                            moveNext(e, nextRefs[index]);
                          }}
                          onKeyDown={(e) => {
                            const prevRefs = [null, input1, input2, input3];
                            movePrev(e, prevRefs[index]);
                          }}
                          className="relative w-16 h-16 border-2 border-[#F1F5F9] rounded-2xl text-center text-2xl font-bold text-[#111827] focus:border-[#FF4D6D] focus:shadow-lg focus:shadow-[#FF4D6D]/10 transition-all duration-300 outline-none bg-white"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Verify Button */}
                  <button
                    onClick={handleVerify}
                    disabled={loading}
                    className="relative w-full overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl transition-transform duration-300 group-hover:scale-[1.02] group-active:scale-[0.98]"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
                    <div className="relative flex items-center justify-center h-14 px-6 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl text-white font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed">
                      {loading ? (
                        <div className="flex items-center gap-3">
                          <svg
                            className="animate-spin h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Verifying...
                        </div>
                      ) : (
                        "Verify & Continue"
                      )}
                    </div>
                  </button>

                  {/* Resend OTP */}
                  <div className="text-center space-y-2">
                    <button
                      onClick={resendOtp}
                      className="text-[#FF4D6D] font-medium hover:text-[#FF85A2] transition-colors duration-300 text-sm"
                    >
                      Resend OTP
                    </button>
                    <p className="text-xs text-[#9CA3AF]">
                      Didn't receive the code? Check your SMS or request again
                    </p>
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-[#F1F5F9]">
                <p className="text-[11px] text-center text-[#9CA3AF] leading-relaxed">
                  By continuing you agree to our{" "}
                  <button className="text-[#FF4D6D] font-medium hover:underline transition-all">
                    Terms & Conditions
                  </button>{" "}
                  and{" "}
                  <button className="text-[#FF4D6D] font-medium hover:underline transition-all">
                    Privacy Policy
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
