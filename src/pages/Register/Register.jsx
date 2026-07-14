import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkMobile, registerUser } from "../../services/authService";
import {
  FaArrowLeft,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "mobile"
          ? e.target.value.replace(/\D/g, "")
          : e.target.value,
    });
  };

  const handleRegister = async () => {
    if (!form.name.trim()) {
      alert("Enter Full Name");
      return;
    }

    if (form.mobile.length !== 10) {
      alert("Enter Valid Mobile Number");
      return;
    }

    if (!form.email.trim()) {
      alert("Enter Email");
      return;
    }

    if (!form.password.trim()) {
      alert("Enter Password");
      return;
    }

    if (form.password.length < 4) {
      alert("Password must be at least 4 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      // Check Mobile
      const check = await checkMobile(form.mobile);

      console.log("Mobile Check =>", check);

      // Mobile already registered
      if (check.Result === "false" || check.result === "false") {
        alert(check.ResponseMsg || check.responseMsg);
        return;
      }

      // Register
      const res = await registerUser({
        name: form.name,
        email: form.email,
        mobile: form.mobile,
        password: form.password,
      });

      console.log("Register =>", res);

      if (res.Result === "true" || res.result === "true") {
        alert(res.ResponseMsg || res.responseMsg);

        navigate("/login", {
          state: {
            mobile: form.mobile,
          },
          replace: true,
        });
      } else {
        alert(res.ResponseMsg || res.responseMsg);
      }
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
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

        <h1 className="text-3xl font-bold text-center text-pink-600">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2">Register to continue</p>

        {/* Name */}

        <div className="mt-7">
          <label className="font-semibold">Full Name</label>

          <div className="flex items-center mt-2 border rounded-xl px-4">
            <FaUser className="text-pink-600" />

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter Full Name"
              className="w-full p-4 outline-none"
            />
          </div>
        </div>

        {/* Mobile */}

        <div className="mt-5">
          <label className="font-semibold">Mobile Number</label>

          <div className="flex items-center mt-2 border rounded-xl px-4">
            <FaPhoneAlt className="text-pink-600" />

            <input
              type="tel"
              name="mobile"
              maxLength={10}
              value={form.mobile}
              onChange={handleChange}
              placeholder="Enter Mobile Number"
              className="w-full p-4 outline-none"
            />
          </div>
        </div>

        {/* Email */}

        <div className="mt-5">
          <label className="font-semibold">Email</label>

          <div className="flex items-center mt-2 border rounded-xl px-4">
            <FaEnvelope className="text-pink-600" />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter Email"
              className="w-full p-4 outline-none"
            />
          </div>
        </div>

        {/* Password */}

        <div className="mt-5">
          <label className="font-semibold">Password</label>

          <div className="flex items-center mt-2 border rounded-xl px-4">
            <FaLock className="text-pink-600" />

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter Password"
              className="w-full p-4 outline-none"
            />
          </div>
        </div>

        {/* Confirm Password */}

        <div className="mt-5">
          <label className="font-semibold">Confirm Password</label>

          <div className="flex items-center mt-2 border rounded-xl px-4">
            <FaLock className="text-pink-600" />

            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full p-4 outline-none"
            />
          </div>
        </div>

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full mt-8 bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-bold"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <div className="text-center mt-6">
          <span className="text-gray-500">Already have an account?</span>

          <button
            onClick={() => navigate("/login")}
            className="ml-2 text-pink-600 font-bold"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
