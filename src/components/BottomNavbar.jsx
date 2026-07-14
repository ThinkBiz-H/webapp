import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaFemale,
  FaGift,
  FaShoppingCart,
  FaCalendarAlt,
  FaUser,
} from "react-icons/fa";

import LoginModal from "./LoginModal";

export default function BottomNavbar() {
  const navigate = useNavigate();

  const [showLogin, setShowLogin] = useState(false);

  const tabs = [
    {
      title: "Women",
      path: "/",
      icon: <FaFemale size={20} />,
    },
    {
      title: "Refer",
      path: "/refer",
      icon: <FaGift size={20} />,
    },
    {
      title: "Booking",
      path: "/booking",
      icon: <FaCalendarAlt size={20} />,
    },
    {
      title: "Account",
      path: "/account",
      icon: <FaUser size={20} />,
    },
  ];

  const handleAccountClick = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      navigate("/account");
    } else {
      setShowLogin(true);
    }
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
        <div className="relative flex justify-around items-center h-16">
          {/* Left Side */}
          {tabs.slice(0, 2).map((tab) => (
            <NavLink
              key={tab.title}
              to={tab.path}
              className={({ isActive }) =>
                `flex flex-col items-center text-xs ${
                  isActive ? "text-pink-600" : "text-gray-500"
                }`
              }
            >
              {tab.icon}
              <span>{tab.title}</span>
            </NavLink>
          ))}

          {/* Cart */}
          <NavLink
            to="/cart"
            className="absolute -top-5 left-1/2 -translate-x-1/2"
          >
            <div className="w-16 h-16 rounded-full bg-pink-600 shadow-xl flex items-center justify-center border-4 border-white">
              <FaShoppingCart className="text-white text-2xl" />
            </div>
          </NavLink>

          <div className="w-16"></div>

          {/* Right Side */}
          {tabs.slice(2).map((tab) =>
            tab.title === "Account" ? (
              <button
                key={tab.title}
                onClick={handleAccountClick}
                className="flex flex-col items-center text-xs text-gray-500"
              >
                {tab.icon}
                <span>{tab.title}</span>
              </button>
            ) : (
              <NavLink
                key={tab.title}
                to={tab.path}
                className={({ isActive }) =>
                  `flex flex-col items-center text-xs ${
                    isActive ? "text-pink-600" : "text-gray-500"
                  }`
                }
              >
                {tab.icon}
                <span>{tab.title}</span>
              </NavLink>
            ),
          )}
        </div>
      </div>

      {/* Login Popup */}
      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
}
