import { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaLocationArrow, FaCheckCircle } from "react-icons/fa";

export default function LocationPicker({ onLocationSelect }) {
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported on this device.");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
            {
              headers: {
                Accept: "application/json",
              },
            },
          );

          const data = await response.json();

          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.county ||
            "";

          const pincode = data.address.postcode || "";

          const fullAddress = data.display_name || "";

          setAddress(fullAddress);

          onLocationSelect({
            address: fullAddress,
            city,
            pincode,
            lat_map: lat,
            long_map: lng,
          });
        } catch (e) {
          console.log(e);
          setError("Unable to fetch address.");
        }

        setLoading(false);
      },
      () => {
        setLoading(false);
        setError("Location permission denied.");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-5 border">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
          <FaMapMarkerAlt className="text-pink-600 text-xl" />
        </div>

        <div>
          <h3 className="font-bold text-lg">Current Location</h3>

          <p className="text-sm text-gray-500">
            We automatically detect your location.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-pink-500 border-t-transparent mx-auto"></div>

          <p className="mt-4 text-gray-500">Detecting your location...</p>
        </div>
      ) : error ? (
        <div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600">
            {error}
          </div>

          <button
            onClick={getCurrentLocation}
            className="mt-5 w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl font-semibold"
          >
            Retry Location
          </button>
        </div>
      ) : (
        <>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-green-600 font-semibold">
              <FaCheckCircle />
              Location Found
            </div>

            <p className="mt-3 text-gray-700 leading-7 break-words">
              {address}
            </p>
          </div>

          <button
            onClick={getCurrentLocation}
            className="mt-5 w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-3"
          >
            <FaLocationArrow />
            Refresh Location
          </button>
        </>
      )}
    </div>
  );
}
