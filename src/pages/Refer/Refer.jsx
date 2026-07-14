import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaGift,
  FaShareAlt,
  FaCopy,
  FaUserFriends,
  FaWallet,
} from "react-icons/fa";
import toast from "react-hot-toast";

import { getReferData } from "../../services/authService";

export default function Refer() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [refer, setRefer] = useState({
    code: "",
    signupcredit: "0",
    refercredit: "0",
  });

  useEffect(() => {
    loadRefer();
  }, []);

  const loadRefer = async () => {
    try {
      setLoading(true);

      const user = JSON.parse(localStorage.getItem("user"));

      const uid = user?.id || user?.uid || user?.UserLogin?.id || "";

      const res = await getReferData(uid);

      console.log("REFER RESPONSE =>", res);

      if (
        res.Result === "true" ||
        res.result === true ||
        res.ResponseCode === "200"
      ) {
        setRefer({
          code: res.code,
          signupcredit: res.signupcredit,
          refercredit: res.refercredit,
        });
      }
    } catch (e) {
      console.log(e);
      toast.error("Unable to load referral data");
    } finally {
      setLoading(false);
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(refer.code);

      toast.success("Referral Code Copied");
    } catch (e) {
      alert("Referral Code Copied");
    }
  };

  const shareRefer = async () => {
    const message = `🎉 Join GlamRide!

Use my referral code *${refer.code}*

Your friend gets ₹${refer.refercredit} on the first successful order.

I get ₹${refer.signupcredit} in my wallet.

Download App:
https://play.google.com/store/apps/details?id=com.glamride.app`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Refer & Earn",
          text: message,
        });

        return;
      } catch (e) {}
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      {/* Header */}
      <div className="bg-white shadow sticky top-0 z-50">
        <div className="flex items-center gap-4 p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center"
          >
            <FaArrowLeft className="text-pink-600" />
          </button>

          <h2 className="text-xl font-bold">Refer & Earn</h2>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-[70vh]">
          <div className="text-pink-600 text-lg font-semibold">Loading...</div>
        </div>
      ) : (
        <div className="p-5">
          {/* Hero */}
          <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-pink-600 text-white p-8 text-center shadow-lg">
            <FaGift className="mx-auto text-6xl mb-5" />

            <h1 className="text-3xl font-bold">Refer your Friends</h1>

            <p className="mt-3 text-pink-100">
              Invite friends and earn wallet rewards.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white/20 rounded-2xl p-4">
                <FaUserFriends className="mx-auto text-3xl mb-2" />
                <p className="text-sm">Friend Gets</p>
                <h2 className="text-2xl font-bold">₹{refer.refercredit}</h2>
              </div>

              <div className="bg-white/20 rounded-2xl p-4">
                <FaWallet className="mx-auto text-3xl mb-2" />
                <p className="text-sm">You Get</p>
                <h2 className="text-2xl font-bold">₹{refer.signupcredit}</h2>
              </div>
            </div>
          </div>

          {/* Referral Code */}
          <div className="bg-white rounded-3xl shadow mt-6 p-6">
            <p className="text-center text-gray-500">Your Referral Code</p>

            <div className="border-2 border-dashed border-pink-500 rounded-2xl p-5 mt-5 flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-widest text-pink-600">
                {refer.code}
              </h2>

              <button
                onClick={copyCode}
                className="bg-pink-600 text-white px-5 py-3 rounded-xl flex items-center gap-2"
              >
                <FaCopy />
                Copy
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-pink-600 text-white flex items-center justify-center">
                  1
                </div>
                <p className="font-medium">
                  Share your referral code with your friends.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-pink-600 text-white flex items-center justify-center">
                  2
                </div>
                <p className="font-medium">
                  Friend gets ₹{refer.refercredit} on first successful booking.
                </p>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-pink-600 text-white flex items-center justify-center">
                  3
                </div>
                <p className="font-medium">
                  You receive ₹{refer.signupcredit} directly in your wallet.
                </p>
              </div>
            </div>

            {/* Share Button */}
            <button
              onClick={shareRefer}
              className="w-full mt-8 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg"
            >
              <FaShareAlt size={22} />
              Invite Friends Now
            </button>

            {/* Info */}
            <div className="mt-6 bg-pink-50 rounded-2xl p-4 border border-pink-100">
              <h3 className="font-bold text-pink-600 mb-2">How it works?</h3>

              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Share your referral code with your friends.</li>
                <li>• Your friend signs up using your code.</li>
                <li>
                  • Friend receives ₹{refer.refercredit} after the first
                  successful booking.
                </li>
                <li>
                  • You receive ₹{refer.signupcredit} directly in your wallet.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
