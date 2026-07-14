import { useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaArrowLeft, FaMobileAlt } from "react-icons/fa";
import { sendOtp, verifyOtp } from "../../services/authService";

export default function Otp() {
  const navigate = useNavigate();
  const location = useLocation();

  const mobile = location.state?.mobile || "";

  const [loading, setLoading] = useState(false);

  const input1 = useRef();
  const input2 = useRef();
  const input3 = useRef();
  const input4 = useRef();

  const moveNext = (e, next) => {
    if (e.target.value.length === 1 && next) {
      next.current.focus();
    }
  };

  const movePrev = (e, prev) => {
    if (e.key === "Backspace" && e.target.value === "" && prev) {
      prev.current.focus();
    }
  };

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

      console.log("Verify OTP =>", res);

      if (res.result === "true" || res.Result === "true") {
        const user = res.user || res.UserLogin;

        if (user) {
          localStorage.setItem("user", JSON.stringify(user));
        }

        alert(res.responseMsg || res.ResponseMsg);

        navigate("/", {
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

  const resendOtp = async () => {
    try {
      const res = await sendOtp(mobile);

      alert(res.responseMsg || res.ResponseMsg);
    } catch (err) {
      console.log(err);
      alert("Unable to resend OTP");
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 flex justify-center items-center px-5">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-pink-100 flex justify-center items-center"
        >
          <FaArrowLeft className="text-pink-600" />
        </button>

        <div className="flex justify-center mt-6">
          <div className="w-24 h-24 rounded-full bg-pink-100 flex justify-center items-center">
            <FaMobileAlt className="text-5xl text-pink-600" />
          </div>
        </div>

        <h2 className="text-center text-3xl font-bold mt-6">
          OTP Verification
        </h2>

        <p className="text-center text-gray-500 mt-2">OTP sent to</p>

        <p className="text-center font-bold text-lg mt-1">+91 {mobile}</p>

        <div className="flex justify-center gap-4 mt-10">
          <input
            ref={input1}
            maxLength={1}
            onChange={(e) => moveNext(e, input2)}
            className="w-16 h-16 rounded-xl border-2 text-center text-2xl font-bold outline-none focus:border-pink-500"
          />

          <input
            ref={input2}
            maxLength={1}
            onKeyDown={(e) => movePrev(e, input1)}
            onChange={(e) => moveNext(e, input3)}
            className="w-16 h-16 rounded-xl border-2 text-center text-2xl font-bold outline-none focus:border-pink-500"
          />

          <input
            ref={input3}
            maxLength={1}
            onKeyDown={(e) => movePrev(e, input2)}
            onChange={(e) => moveNext(e, input4)}
            className="w-16 h-16 rounded-xl border-2 text-center text-2xl font-bold outline-none focus:border-pink-500"
          />

          <input
            ref={input4}
            maxLength={1}
            onKeyDown={(e) => movePrev(e, input3)}
            className="w-16 h-16 rounded-xl border-2 text-center text-2xl font-bold outline-none focus:border-pink-500"
          />
        </div>

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full mt-10 bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-bold"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <div className="text-center mt-6">
          <span className="text-gray-500">Didn't receive OTP?</span>

          <button onClick={resendOtp} className="ml-2 text-pink-600 font-bold">
            Resend
          </button>
        </div>
      </div>
    </div>
  );
}
