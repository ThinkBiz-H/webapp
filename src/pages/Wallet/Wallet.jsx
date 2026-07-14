import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaWallet,
  FaArrowDown,
  FaArrowUp,
  FaMoneyBillWave,
} from "react-icons/fa";

import { getWallet } from "../../services/authService";

export default function Wallet() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [wallet, setWallet] = useState({
    wallet: "0",
    credittotal: "0",
    debittotal: "0",
    Walletitem: [],
  });

  useEffect(() => {
    loadWallet();
  }, []);

  const loadWallet = async () => {
    try {
      setLoading(true);

      const user = JSON.parse(localStorage.getItem("user"));

      const uid = user?.id || user?.uid || user?.UserLogin?.id || "";

      const res = await getWallet(uid);

      console.log("WALLET RESPONSE =>", res);

      if (
        res.Result === "true" ||
        res.result === true ||
        res.ResponseCode === "200"
      ) {
        setWallet({
          wallet: res.wallet || "0",
          credittotal: res.credittotal || "0",
          debittotal: res.debittotal || "0",
          Walletitem: res.Walletitem || [],
        });
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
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

          <h2 className="text-xl font-bold">My Wallet</h2>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-[70vh]">
          <h2 className="text-pink-600 text-lg font-semibold">Loading...</h2>
        </div>
      ) : (
        <div className="p-5">
          {/* Wallet Card */}

          <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-pink-600 p-8 text-white shadow-lg">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-pink-100">Available Balance</p>

                <h1 className="text-5xl font-bold mt-3">₹{wallet.wallet}</h1>
              </div>

              <FaWallet size={60} className="opacity-80" />
            </div>
          </div>

          {/* Credit Debit */}

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-green-500 rounded-2xl text-white p-5 shadow">
              <div className="flex items-center gap-3">
                <FaArrowDown size={24} />

                <div>
                  <p className="text-green-100">Income</p>

                  <h2 className="text-3xl font-bold">₹{wallet.credittotal}</h2>
                </div>
              </div>
            </div>

            <div className="bg-red-500 rounded-2xl text-white p-5 shadow">
              <div className="flex items-center gap-3">
                <FaArrowUp size={24} />

                <div>
                  <p className="text-red-100">Expense</p>

                  <h2 className="text-3xl font-bold">₹{wallet.debittotal}</h2>
                </div>
              </div>
            </div>
          </div>

          {/* Transaction Heading */}

          <div className="flex justify-between items-center mt-8 mb-4">
            <h2 className="text-xl font-bold">Transactions</h2>

            <FaMoneyBillWave className="text-pink-600 text-2xl" />
          </div>

          {wallet.Walletitem.length === 0 ? (
            <div className="bg-white rounded-3xl shadow p-10 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
                className="w-28 mx-auto"
              />

              <h2 className="font-bold text-xl mt-5">No Transactions</h2>

              <p className="text-gray-500 mt-2">
                Your wallet history will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {" "}
              {wallet.Walletitem.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow p-4 flex justify-between items-center"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
                      <FaMoneyBillWave className="text-pink-600 text-xl" />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-800">
                        {item.message}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {item.status}
                      </p>
                    </div>
                  </div>

                  <h2
                    className={`text-xl font-bold ${
                      Number(item.amt) >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    ₹{item.amt}
                  </h2>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
