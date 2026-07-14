import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClipboardList,
  FaWallet,
  FaGift,
  FaQuestionCircle,
  FaSignOutAlt,
  FaChevronRight,
  FaEdit,
} from "react-icons/fa";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (data) setUser(data);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const menus = [
    {
      icon: <FaClipboardList />,
      title: "My Bookings",
      path: "/booking",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Manage Address",
      path: "/address",
    },
    {
      icon: <FaWallet />,
      title: "Wallet",
      path: "/wallet",
    },
    {
      icon: <FaGift />,
      title: "Refer & Earn",
      path: "/refer",
    },
    {
      icon: <FaQuestionCircle />,
      title: "Help & Support",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <div className="bg-white shadow sticky top-0">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-pink-100 flex justify-center items-center"
          >
            <FaArrowLeft className="text-pink-600" />
          </button>

          <h2 className="font-bold text-xl">My Profile</h2>

          <button
            onClick={() => navigate("/edit-profile")}
            className="text-pink-600 text-xl"
          >
            <FaEdit />
          </button>
        </div>
      </div>

      <div className="bg-pink-600 text-white p-6">
        <div className="w-24 h-24 rounded-full bg-white flex justify-center items-center text-pink-600 text-5xl mx-auto">
          <FaUser />
        </div>

        <h2 className="text-2xl font-bold text-center mt-4">{user.name}</h2>

        <div className="flex justify-center gap-2 mt-3">
          <FaPhone />
          {user.mobile}
        </div>

        <div className="flex justify-center gap-2 mt-2">
          <FaEnvelope />
          {user.email}
        </div>
      </div>

      <div className="p-4 space-y-3">
        {menus.map((item, i) => (
          <div
            key={i}
            onClick={() => item.path && navigate(item.path)}
            className="bg-white rounded-xl shadow p-4 flex justify-between cursor-pointer"
          >
            <div className="flex gap-4 items-center">
              <div className="text-pink-600">{item.icon}</div>

              <span>{item.title}</span>
            </div>

            <FaChevronRight />
          </div>
        ))}

        <button
          onClick={logout}
          className="w-full mt-5 bg-red-500 text-white py-4 rounded-xl font-bold flex justify-center gap-3 items-center"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
}
