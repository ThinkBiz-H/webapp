import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarkerAlt } from "react-icons/fa";
import { getTimeSlots } from "../../services/timeService";

export default function DateTime() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const address = JSON.parse(localStorage.getItem("selectedAddress"));

  const uid = user?.id || user?.uid || user?.UserLogin?.id || "";

  const rawCid = localStorage.getItem("cid");
  const cid =
    rawCid && rawCid !== "undefined" && rawCid !== "null" ? rawCid : "";
  const [loading, setLoading] = useState(true);

  const [dates, setDates] = useState([]);
  const [slots, setSlots] = useState([]);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  useEffect(() => {
    loadSlots();
  }, []);

  const loadSlots = async () => {
    try {
      setLoading(true);

      console.log("UID =>", uid);
      console.log("CID =>", cid);

      if (!uid) {
        alert("User ID not found");
        return;
      }

      if (!cid) {
        alert("Category ID (cid) not found");
        return;
      }

      const res = await getTimeSlots(uid, cid);

      console.log("Time Slot Response =>", res);

      if (res.Result === "true" && res.TimeslotData?.length > 0) {
        const data = res.TimeslotData[0];

        console.log("Days =>", data.days);
        console.log("Slots =>", data.tslot);

        setDates(data.days || []);
        setSlots(data.tslot || []);

        if (data.days?.length > 0) {
          setSelectedDate(data.days[0]);
        }

        if (data.tslot?.length > 0) {
          setSelectedTime(data.tslot[0]);
        }
      } else {
        alert(res.ResponseMsg || "No Time Slot Found");
      }
    } catch (err) {
      console.log(err);
      alert("Failed to load time slots");
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    if (!selectedTime) {
      alert("Please Select Time Slot");
      return;
    }

    localStorage.setItem(
      "bookingSlot",
      JSON.stringify({
        date: selectedDate,
        time: selectedTime,
      }),
    );

    navigate("/checkout");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-100 pb-28">
      {/* Header */}
      <div className="bg-white shadow sticky top-0 z-50">
        <div className="flex items-center gap-4 p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center"
          >
            <FaArrowLeft className="text-pink-600" />
          </button>

          <h2 className="text-xl font-bold">Select Date & Time</h2>
        </div>
      </div>

      {/* Selected Address */}

      {address && (
        <div className="bg-white m-4 rounded-2xl shadow p-4">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <FaMapMarkerAlt className="text-pink-600 mt-1" />

              <div>
                <h3 className="font-bold">{address.type}</h3>

                <p className="text-sm text-gray-600">
                  {address.hno}, {address.landmark}
                </p>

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
      )}

      {/* Date */}

      <div className="p-4">
        <h3 className="font-bold text-lg mb-4">Choose Date</h3>

        <div className="flex gap-3 overflow-x-auto pb-2">
          {dates.map((item, index) => (
            <button
              key={index}
              onClick={() => setSelectedDate(item)}
              className={`min-w-[90px] rounded-2xl p-3 border-2 ${
                selectedDate === item
                  ? "bg-pink-600 text-white border-pink-600"
                  : "bg-white border-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Time */}

      <div className="px-4">
        <h3 className="font-bold text-lg mb-4">Available Slots</h3>

        <div className="grid grid-cols-2 gap-4">
          {slots.map((slot, index) => (
            <button
              key={index}
              onClick={() => setSelectedTime(slot)}
              className={`rounded-xl py-3 border-2 font-semibold ${
                selectedTime === slot
                  ? "bg-pink-600 text-white border-pink-600"
                  : "bg-white border-gray-200"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom */}

      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4">
        <button
          onClick={handleContinue}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-2xl font-bold text-lg"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
