import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

export default function Checkout() {
  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const booking = JSON.parse(localStorage.getItem("bookingSlot")) || {};

  const address = JSON.parse(localStorage.getItem("selectedAddress")) || {};

  const rawCid = localStorage.getItem("cid");
  const cid =
    rawCid && rawCid !== "undefined" && rawCid !== "null" ? rawCid : "";

  console.log("Checkout incoming cid:", cid);
  console.log("Checkout localStorage.cid:", localStorage.getItem("cid"));

  const subtotal = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.qty),
      0,
    );
  }, [cart]);

  // Android App
  const addonTotal = 0;

  const total = subtotal + addonTotal;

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

          <h2 className="text-xl font-bold">Booking Summary</h2>
        </div>
      </div>

      {/* Address */}

      <div className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
        <div className="flex justify-between">
          <div className="flex gap-3">
            <FaMapMarkerAlt className="text-pink-600 text-xl mt-1" />

            <div>
              <h3 className="font-bold">{address.type || "Address"}</h3>

              <p className="text-sm text-gray-600">{address.hno}</p>

              <p className="text-sm text-gray-600">{address.landmark}</p>

              <p className="text-sm text-gray-600">{address.address}</p>
            </div>
          </div>

          <button
            onClick={() => navigate("/address")}
            className="text-pink-600 font-semibold text-sm"
          >
            Change
          </button>
        </div>
      </div>

      {/* Date Time */}

      <div className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
        <div className="flex justify-between">
          <div className="flex gap-3">
            <FaCalendarAlt className="text-pink-600 text-xl mt-1" />

            <div>
              <h3 className="font-bold">{booking.date}</h3>

              <p className="text-sm text-gray-600">{booking.time}</p>
            </div>
          </div>

          <button
            onClick={() => navigate("/date-time")}
            className="text-pink-600 font-semibold text-sm"
          >
            Change
          </button>
        </div>
      </div>

      {/* Services */}

      <div className="mx-4 mt-4">
        <h3 className="font-bold text-lg mb-3">Selected Services</h3>

        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow p-3 flex gap-3 mb-3"
          >
            <img
              src={`http://localhost/glamride/${item.img}`}
              alt=""
              className="w-24 h-24 rounded-xl object-cover"
            />

            <div className="flex-1">
              <h4 className="font-bold">{item.title}</h4>

              <p className="text-pink-600 font-bold mt-2">₹{item.price}</p>

              <p className="text-gray-500">Qty : {item.qty}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Price */}

      <div className="bg-white rounded-2xl shadow mx-4 mt-4 p-4">
        <div className="flex justify-between py-2">
          <span>Service Total</span>

          <span>₹{subtotal}</span>
        </div>

        <div className="flex justify-between py-2">
          <span>Add On</span>

          <span>₹{addonTotal}</span>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between font-bold text-xl">
          <span>Total</span>

          <span className="text-pink-600">₹{total}</span>
        </div>
      </div>

      {/* Bottom */}

      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4">
        <button
          onClick={() => {
            console.log("Checkout outgoing cid:", cid);
            console.log(
              "Checkout outgoing localStorage.cid:",
              localStorage.getItem("cid"),
            );
            navigate("/payment", {
              state: {
                total,
              },
            });
          }}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-2xl font-bold text-lg"
        >
          Proceed To Payment • ₹{total}
        </button>
      </div>
    </div>
  );
}
