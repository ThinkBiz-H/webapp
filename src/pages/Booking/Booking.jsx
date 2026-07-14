import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { getBookings } from "../../services/authService";
const BASE_URL = "http://localhost/glamride/";

export default function Booking() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const userid = user?.id || user?.uid || user?.UserLogin?.id;

      const res = await getBookings(userid);

      console.log("Bookings =>", res);

      if (res.result) {
        setBookings(res.data);
      } else {
        setBookings([]);
      }
    } catch (e) {
      console.log(e);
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

          <h2 className="text-xl font-bold">My Bookings</h2>
        </div>
      </div>

      {/* Empty */}

      {bookings.length === 0 ? (
        <div className="flex flex-col justify-center items-center mt-32">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt=""
            className="w-32 mb-5"
          />

          <h2 className="text-xl font-bold">No Bookings Yet</h2>

          <p className="text-gray-500 mt-2">
            Your booked services will appear here.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-pink-600 text-white px-8 py-3 rounded-xl"
          >
            Book Now
          </button>
        </div>
      ) : (
        <div className="p-4 space-y-5">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-2xl shadow p-5">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold">Booking #{booking.id}</h3>

                  <p className="text-gray-500 mt-1">
                    Service ID : {booking.main_serviceid}
                  </p>
                </div>

                <span className="bg-pink-100 text-pink-600 px-4 py-1 rounded-full font-semibold">
                  ₹{booking.final_amount}
                </span>
              </div>
              <img
                src={BASE_URL + booking.img}
                alt={booking.title}
                className="w-24 h-24 rounded-xl object-cover"
              />

              <h3 className="font-bold text-lg">{booking.title}</h3>

              <p className="text-gray-500">{booking.subTitle}</p>

              <p className="text-pink-600 font-bold">₹{booking.price}</p>
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3">
                  <FaCalendarAlt className="text-pink-600" />
                  <span>{booking.booking_date_time}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaClock className="text-pink-600" />
                  <span>{booking.payment_status}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-pink-600" />
                  <span>{booking.user_address}</span>
                  <p className="text-sm font-semibold text-pink-600">
                    OTP : {booking.otp}
                  </p>
                </div>

                <div className="flex justify-between mt-4">
                  <span className="font-semibold">Booking Status</span>

                  <span
                    className={`px-4 py-1 rounded-full text-white ${
                      booking.booking_status == 0
                        ? "bg-yellow-500"
                        : "bg-green-600"
                    }`}
                  >
                    {booking.booking_status == 0 ? "Pending" : "Completed"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
