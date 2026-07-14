import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaArrowLeft, FaPhoneAlt } from "react-icons/fa";
import { sendOtp } from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobile, setMobile] = useState(location.state?.mobile || "");
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!mobile.trim()) {
      alert("Enter Mobile Number");
      return;
    }

    if (mobile.length !== 10) {
      alert("Enter Valid Mobile Number");
      return;
    }

    try {
      setLoading(true);

      const res = await sendOtp(mobile);

      console.log("Send OTP =>", res);

      if (res.result === "true") {
        alert(res.responseMsg);

        navigate("/otp", {
          state: {
            mobile,
            type: "login",
          },
        });
      } else {
        alert(res.responseMsg);
      }
    } catch (err) {
      console.log(err);
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center"
        >
          <FaArrowLeft className="text-pink-600" />
        </button>

        <h1 className="text-3xl font-bold text-center text-pink-600">Login</h1>

        <p className="text-center text-gray-500 mt-2">
          Login with Mobile Number
        </p>

        <div className="mt-8">
          <label className="font-semibold">Mobile Number</label>

          <div className="flex items-center border rounded-xl mt-2 px-4">
            <FaPhoneAlt className="text-pink-600" />

            <input
              type="tel"
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter Mobile Number"
              className="w-full p-4 outline-none"
            />
          </div>
        </div>

        <button
          onClick={handleContinue}
          disabled={loading}
          className="w-full mt-8 bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-bold"
        >
          {loading ? "Sending OTP..." : "Continue"}
        </button>

        <div className="text-center mt-6">
          <span className="text-gray-500">New User?</span>

          <button
            onClick={() => navigate("/register")}
            className="ml-2 text-pink-600 font-bold"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
