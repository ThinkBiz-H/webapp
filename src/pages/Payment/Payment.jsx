import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaGooglePay, FaMoneyBillWave } from "react-icons/fa";

import { addBooking, getPaymentGateway } from "../../services/authService";

export default function Payment() {
  const navigate = useNavigate();

  const [gateways, setGateways] = useState([]);
  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(false);

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const user = JSON.parse(localStorage.getItem("user"));
  const slot = JSON.parse(localStorage.getItem("bookingSlot")) || {};
  const address = JSON.parse(localStorage.getItem("selectedAddress")) || {};

  const uid = user?.id || user?.uid || user?.UserLogin?.id || "";

  const rawCid = localStorage.getItem("cid");
  const cid =
    rawCid && rawCid !== "undefined" && rawCid !== "null" ? rawCid : "";

  const subtotal = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.qty),
      0,
    );
  }, [cart]);

  const total = subtotal;
  useEffect(() => {
    setMethod("1");

    loadGateway();
  }, []);

  const loadGateway = async () => {
    try {
      const res = await getPaymentGateway();

      console.log("Payment Gateway =>", res);

      if (res.Result === "true") {
        setGateways(res.data);
      }
    } catch (e) {
      console.log(e);
    }
  };

  const paymentMethods = [
    {
      id: "1", // Online
      title: "Online",
      icon: <FaGooglePay size={22} />,
    },
    {
      id: "2", // Cash
      title: "Cash On Delivery",
      icon: <FaMoneyBillWave size={22} />,
    },
  ];
  // ================================
  // Razorpay Script Loader
  // ================================
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);

      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };
  const createBooking = async (transactionId = "") => {
    console.log("CREATE BOOKING CALLED");

    const bookingDateTime = `${slot.date} ${slot.time}`;

    const fullAddress = [
      address.hno,
      address.landmark,
      address.address,
      address.city,
      address.pincode,
    ]
      .filter(Boolean)
      .join(", ");

    const payload = {
      child_serviceid: cart.map((item) => item.id).join(","),
      main_serviceid: cart[0].id,
      userid: uid,
      payment_status: method === "2" ? "Cash" : "Online",

      booking_date_time: bookingDateTime,
      user_address: fullAddress,

      booking_status: "0",
      user_lat_long: `${address.lat_map || ""},${address.long_map || ""}`,
      final_amount: total,
    };
    // 👇 YE LINE YAHAN ADD KARNI HAI
    console.log("BOOKING PAYLOAD =>", payload);

    const res = await addBooking(payload);

    console.log("BOOKING RESPONSE =>", res);

    return res;
  };
  const openRazorpay = async () => {
    const loaded = await loadRazorpay();

    if (!loaded) {
      alert("Unable to load Razorpay");

      return;
    }

    console.log("Gateway List =>", gateways);

    const gateway = gateways.find(
      (item) =>
        item.title?.toLowerCase().includes("razor") ||
        item.name?.toLowerCase().includes("razor"),
    );

    if (!gateway) {
      alert("Razorpay Gateway Not Found");

      return;
    }

    console.log("Selected Gateway =>", gateway);

    const options = {
      key: gateway.attributes || gateway.mAttributes,

      amount: total * 100,

      currency: "INR",

      name: "GlamRide",

      description: "Service Booking",

      prefill: {
        name: user?.name || "",

        email: user?.email || "",

        contact: user?.mobile || "",
      },

      theme: {
        color: "#E91E63",
      },

      handler: function (response) {
        console.log("Payment Success");

        console.log(response);
      },
    };

    const razorpay = new window.Razorpay(options);

    razorpay.on("payment.failed", function (response) {
      console.log(response);

      alert(response.error.description || "Payment Failed");
    });

    razorpay.open();
  };
  const handlePayment = async () => {
    try {
      setLoading(true);

      // CASH FLOW
      if (method === "2") {
        const booking = await createBooking("");

        console.log("Booking Response =>", booking);

        if (!booking.result) {
          alert(booking.responseMsg || "Booking Failed");
          return;
        }

        alert(
          `Booking Successful\n\nBooking ID : ${booking.booking_id}\nOTP : ${booking.otp}`,
        );

        localStorage.removeItem("cart");
        localStorage.removeItem("bookingSlot");

        navigate("/booking");
        return;
      }

      // ONLINE PAYMENT
      const loaded = await loadRazorpay();

      if (!loaded) {
        alert("Unable to load Razorpay");
        return;
      }

      const gateway =
        gateways.find(
          (g) =>
            g.title?.toLowerCase().includes("razor") ||
            g.name?.toLowerCase().includes("razor"),
        ) || gateways[0];

      if (!gateway) {
        alert("Payment Gateway Not Found");
        return;
      }

      const options = {
        key: gateway.attributes || gateway.mAttributes || gateway.payment_key,

        amount: Number(total) * 100,

        currency: "INR",

        name: "GlamRide",

        description: "Service Booking",

        prefill: {
          name: user?.name || "",

          email: user?.email || "",

          contact: user?.mobile || "",
        },

        theme: {
          color: "#E91E63",
        },

        handler: async function (response) {
          console.log("PAYMENT SUCCESS");
          console.log(response);

          alert("Payment Success");

          const booking = await createBooking(response.razorpay_payment_id);

          console.log("BOOKING RESPONSE", booking);

          if (!booking.result) {
            alert(booking.message || "Booking Failed");
            return;
          }

          alert("Booking Added Successfully");

          localStorage.removeItem("cart");
          localStorage.removeItem("bookingSlot");

          navigate("/booking");
        },

        modal: {
          ondismiss: function () {
            console.log("Payment Cancelled");
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.log(response);

        alert(response.error?.description || "Payment Failed");
      });

      razorpay.open();
    } catch (e) {
      console.log(e);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 pb-32">
      {/* Header */}
      <div className="bg-white shadow sticky top-0 z-50">
        <div className="flex items-center gap-4 p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center"
          >
            <FaArrowLeft className="text-pink-600" />
          </button>

          <h2 className="text-xl font-bold">Payment</h2>
        </div>
      </div>

      {/* Total */}
      <div className="mx-4 mt-5 bg-gradient-to-r from-pink-600 to-pink-500 rounded-2xl text-white p-6">
        <p className="text-sm">Total Amount</p>

        <h1 className="text-4xl font-bold">₹{total}</h1>
      </div>

      {/* Payment Methods */}
      <div className="mx-4 mt-6">
        <h3 className="font-bold text-lg mb-4">Choose Payment Method</h3>

        <div className="space-y-4">
          {paymentMethods.map((item) => (
            <div
              key={item.id}
              onClick={() => setMethod(item.id)}
              className={`cursor-pointer rounded-2xl border-2 p-4 flex justify-between items-center transition ${
                method === item.id
                  ? "border-pink-600 bg-pink-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="text-pink-600">{item.icon}</div>

                <span className="font-semibold">{item.title}</span>
              </div>

              <input type="radio" checked={method === item.id} readOnly />
            </div>
          ))}
        </div>
      </div>

      {/* Booking Details */}
      <div className="mx-4 mt-6 bg-white rounded-2xl shadow p-5">
        <div className="flex justify-between py-2">
          <span>Date</span>
          <b>{slot.date}</b>
        </div>

        <div className="flex justify-between py-2">
          <span>Time</span>
          <b>{slot.time}</b>
        </div>

        <div className="flex justify-between py-2">
          <span>Address</span>
          <b className="text-right text-sm">
            {[
              address.hno,
              address.landmark,
              address.address,
              address.city,
              address.pincode,
            ]
              .filter(Boolean)
              .join(", ")}
          </b>
        </div>

        <div className="flex justify-between py-2">
          <span>Items</span>
          <b>{cart.length}</b>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span className="text-pink-600">₹{total}</span>
        </div>
      </div>

      {/* Pay Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4">
        <button
          disabled={loading}
          onClick={handlePayment}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-2xl text-lg font-bold"
        >
          {loading ? "Please Wait..." : `Pay ₹${total}`}
        </button>
      </div>
    </div>
  );
}
