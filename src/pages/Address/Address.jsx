import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaHome,
  FaBriefcase,
  FaMapMarkerAlt,
  FaPlus,
} from "react-icons/fa";
import { getAddressList } from "../../services/authService";

export default function Address() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const uid = user?.id || user?.uid || user?.UserLogin?.id || "";

  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!uid) {
      navigate("/login", { replace: true });
      return;
    }

    loadAddress();
  }, []);

  const loadAddress = async () => {
    try {
      setLoading(true);

      const res = await getAddressList(uid);

      console.log("Address List =>", res);

      if (res.Result === "true" || res.result === "true") {
        const list = res.AddressList || res.addressList || [];

        setAddresses(list);

        const saved = JSON.parse(localStorage.getItem("selectedAddress"));

        if (saved && list.some((x) => x.id == saved.id)) {
          setSelected(saved.id);
        } else if (list.length > 0) {
          setSelected(list[0].id);
        }
      } else {
        setAddresses([]);
      }
    } catch (err) {
      console.log(err);
      alert("Unable to load address");
    } finally {
      setLoading(false);
    }
  };

  const continueBooking = () => {
    const address = addresses.find((item) => item.id == selected);

    if (!address) {
      alert("Please Select Address");
      return;
    }

    localStorage.setItem("selectedAddress", JSON.stringify(address));

    navigate("/date-time");
  };

  const getIcon = (type) => {
    switch ((type || "").toLowerCase()) {
      case "home":
        return <FaHome />;

      case "office":
        return <FaBriefcase />;

      default:
        return <FaMapMarkerAlt />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg font-semibold">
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
            className="w-10 h-10 rounded-full bg-pink-100 flex justify-center items-center"
          >
            <FaArrowLeft className="text-pink-600" />
          </button>

          <h2 className="text-xl font-bold">Select Address</h2>
        </div>
      </div>

      {/* Address List */}

      <div className="p-4 space-y-4">
        {addresses.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center text-gray-500">
            No Address Found
          </div>
        ) : (
          addresses.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`rounded-2xl p-4 cursor-pointer border-2 transition ${
                selected == item.id
                  ? "border-pink-600 bg-pink-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex justify-between">
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-full bg-pink-600 text-white flex justify-center items-center text-lg">
                    {getIcon(item.type)}
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">{item.type}</h3>

                    {item.hno && (
                      <p className="text-sm text-gray-600 mt-1">{item.hno}</p>
                    )}

                    {item.landmark && (
                      <p className="text-sm text-gray-600">{item.landmark}</p>
                    )}

                    <p className="text-sm text-gray-600">{item.address}</p>
                  </div>
                </div>

                <input type="radio" checked={selected == item.id} readOnly />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Address */}

      <div className="px-4">
        <button
          onClick={() => navigate("/add-address")}
          className="w-full border-2 border-dashed border-pink-500 rounded-2xl py-5 flex justify-center items-center gap-3 text-pink-600 font-semibold"
        >
          <FaPlus />
          Add New Address
        </button>
      </div>

      {/* Continue */}

      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4">
        <button
          onClick={continueBooking}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-2xl font-bold text-lg"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
