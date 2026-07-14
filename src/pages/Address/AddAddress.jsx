import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaHome,
  FaBriefcase,
  FaMapMarkerAlt,
} from "react-icons/fa";
import LocationPicker from "./LocationPicker";
import { saveAddress } from "../../services/authService";
export default function AddAddress() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const uid = user?.id || user?.uid || user?.UserLogin?.id || "";

  const [loading, setLoading] = useState(false);

  const [type, setType] = useState("Home");

  const [form, setForm] = useState({
    houseno: "",
    landmark: "",
    address: "",
    city: "",
    pincode: "",
    lat_map: "0",
    long_map: "0",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSave = async () => {
    if (!form.houseno.trim()) {
      alert("Enter House No");
      return;
    }

    if (!form.landmark.trim()) {
      alert("Enter Landmark");
      return;
    }

    if (!form.address.trim()) {
      alert("Select Address");
      return;
    }

    try {
      setLoading(true);

      const res = await saveAddress({
        uid,
        aid: 0,
        houseno: form.houseno,
        landmark: form.landmark,
        address: form.address,
        city: form.city,
        pincode: form.pincode,
        type,
        lat_map: form.lat_map,
        long_map: form.long_map,
      });

      console.log("Save Address =>", res);

      if (res.Result === "true") {
        localStorage.setItem(
          "selectedAddress",
          JSON.stringify({
            type,
            hno: form.houseno,
            landmark: form.landmark,
            address: form.address,
            city: form.city,
            pincode: form.pincode,
            lat_map: form.lat_map,
            long_map: form.long_map,
          }),
        );

        navigate("/date-time");
      } else {
        alert(res.ResponseMsg);
      }
    } catch (err) {
      console.log(err);
      alert("Address Save Failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      <div className="bg-white shadow sticky top-0 z-50">
        <div className="flex items-center gap-4 p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-pink-100 flex justify-center items-center"
          >
            <FaArrowLeft className="text-pink-600" />
          </button>

          <h2 className="text-xl font-bold">Add Address</h2>
        </div>
      </div>

      <div className="p-4 space-y-5">
        {" "}
        {/* Address Type */}
        <div>
          <label className="font-semibold">Address Type</label>

          <div className="grid grid-cols-3 gap-3 mt-3">
            <button
              onClick={() => setType("Home")}
              className={`rounded-xl py-3 flex flex-col items-center gap-2 border ${
                type === "Home"
                  ? "bg-pink-600 text-white border-pink-600"
                  : "bg-white"
              }`}
            >
              <FaHome />
              Home
            </button>

            <button
              onClick={() => setType("Office")}
              className={`rounded-xl py-3 flex flex-col items-center gap-2 border ${
                type === "Office"
                  ? "bg-pink-600 text-white border-pink-600"
                  : "bg-white"
              }`}
            >
              <FaBriefcase />
              Office
            </button>

            <button
              onClick={() => setType("Other")}
              className={`rounded-xl py-3 flex flex-col items-center gap-2 border ${
                type === "Other"
                  ? "bg-pink-600 text-white border-pink-600"
                  : "bg-white"
              }`}
            >
              <FaMapMarkerAlt />
              Other
            </button>
          </div>
        </div>
        {/* GOOGLE MAP */}
        <LocationPicker
          onLocationSelect={(location) =>
            setForm((prev) => ({
              ...prev,
              address: location.address,
              city: location.city,
              pincode: location.pincode,
              lat_map: location.lat_map,
              long_map: location.long_map,
            }))
          }
        />
        {/* House No */}
        <div>
          <label className="font-semibold">House / Flat No.</label>

          <input
            type="text"
            name="houseno"
            value={form.houseno}
            onChange={handleChange}
            placeholder="House / Flat No."
            className="w-full mt-2 border rounded-xl p-4 outline-none"
          />
        </div>
        {/* Landmark */}
        <div>
          <label className="font-semibold">Landmark</label>

          <input
            type="text"
            name="landmark"
            value={form.landmark}
            onChange={handleChange}
            placeholder="Nearby Landmark"
            className="w-full mt-2 border rounded-xl p-4 outline-none"
          />
        </div>
        {/* Address */}
        <div>
          <label className="font-semibold">Address</label>

          <textarea
            rows={3}
            name="address"
            value={form.address}
            readOnly
            placeholder="Select location from map"
            className="w-full mt-2 border rounded-xl p-4 bg-gray-100 outline-none"
          />
        </div>
        {/* City */}
        <div>
          <label className="font-semibold">City</label>

          <input
            type="text"
            name="city"
            value={form.city}
            readOnly
            placeholder="City"
            className="w-full mt-2 border rounded-xl p-4 bg-gray-100 outline-none"
          />
        </div>
        {/* Pincode */}
        <div>
          <label className="font-semibold">Pincode</label>

          <input
            type="text"
            name="pincode"
            value={form.pincode}
            readOnly
            placeholder="Pincode"
            className="w-full mt-2 border rounded-xl p-4 bg-gray-100 outline-none"
          />
        </div>
        {/* Save */}
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-bold mt-4"
        >
          {loading ? "Saving..." : "Save Address"}
        </button>
      </div>
    </div>
  );
}
