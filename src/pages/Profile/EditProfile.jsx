import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaLock,
} from "react-icons/fa";

import { updateProfile } from "../../services/authService";

export default function EditProfile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));

    if (data) {
      setUser(data);

      setForm({
        name: data.name || "",
        email: data.email || "",
        mobile: data.mobile || "",
        password: "",
      });
    }
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.name === "mobile"
          ? e.target.value.replace(/\D/g, "")
          : e.target.value,
    });
  };

  const handleUpdate = async () => {
    if (!form.name.trim()) {
      alert("Enter Name");
      return;
    }

    if (!form.password.trim()) {
      alert("Enter Password");
      return;
    }

    try {
      setLoading(true);

      const res = await updateProfile({
        uid: user.id,
        name: form.name,
        password: form.password,
      });

      console.log(res);

      if (res.Result === "true" || res.result === "true") {
        const updatedUser = res.UserLogin || res.user;

        localStorage.setItem("user", JSON.stringify(updatedUser));

        alert(res.ResponseMsg || res.responseMsg);

        navigate("/account", {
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
    <div className="min-h-screen bg-pink-50 flex justify-center items-center px-5">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-pink-100 flex justify-center items-center"
        >
          <FaArrowLeft className="text-pink-600" />
        </button>

        <h2 className="text-3xl font-bold text-center mt-6">Edit Profile</h2>

        <div className="mt-8">
          <label className="font-semibold">Full Name</label>

          <div className="flex items-center border rounded-xl mt-2 px-4">
            <FaUser className="text-pink-600" />

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-4 outline-none"
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="font-semibold">Mobile</label>

          <div className="flex items-center border rounded-xl mt-2 px-4 bg-gray-100">
            <FaPhoneAlt className="text-pink-600" />

            <input
              type="text"
              value={form.mobile}
              disabled
              className="w-full p-4 bg-transparent outline-none"
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="font-semibold">Email</label>

          <div className="flex items-center border rounded-xl mt-2 px-4 bg-gray-100">
            <FaEnvelope className="text-pink-600" />

            <input
              type="email"
              value={form.email}
              disabled
              className="w-full p-4 bg-transparent outline-none"
            />
          </div>
        </div>

        <div className="mt-5">
          <label className="font-semibold">Password</label>

          <div className="flex items-center border rounded-xl mt-2 px-4">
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

        <button
          onClick={handleUpdate}
          disabled={loading}
          className="w-full mt-8 bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-bold"
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>
      </div>
    </div>
  );
}
