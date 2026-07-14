

import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import { getServiceDetail } from "../../services/homeService";
import { addToCartApi } from "../../services/cartService";

const BASE_URL = "http://localhost/glamride/";

export default function PackageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cartLoading, setCartLoading] = useState(false);

  const storedCid = localStorage.getItem("cid");
  const cid =
    location.state?.cid ||
    (storedCid && storedCid !== "undefined" && storedCid !== "null" ? storedCid : "") ||
    "";

  useEffect(() => {
    if (cid) {
      localStorage.setItem("cid", cid);
    }
    loadDetail();
  }, [id, cid]);

  const loadDetail = async () => {
    try {
      setLoading(true);

      const data = await getServiceDetail(id);

      console.log("Service Detail =>", data);

      if (data.result === "true") {
        setService(data.service);
      } else {
        alert(data.responseMsg);
      }
    } catch (err) {
      console.log(err);
      alert("Failed to load service.");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      setCartLoading(true);

      const response = await addToCartApi({
        user_id: user.id,
        product_id: service.id,
        product_name: service.title,
        product_price: service.price,
        product_image: service.images[0],
        quantity: 1,
      });

      console.log(response);

      if (response.success) {
        if (cid) {
          localStorage.setItem("cid", cid);
        }

        alert(response.message);
        navigate("/cart");
      } else {
        alert(response.message);
      }
    } catch (err) {
      console.log(err);
      alert("Unable to add product to cart.");
    } finally {
      setCartLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  if (!service) {
    return (
      <div className="h-screen flex justify-center items-center">
        Service Not Found
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="bg-white sticky top-0 shadow z-50">
        <div className="flex items-center gap-4 p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-pink-100 flex justify-center items-center"
          >
            <FaArrowLeft className="text-pink-600" />
          </button>

          <h2 className="font-bold text-lg">{service.title}</h2>
        </div>
      </div>

      <img
        src={BASE_URL + service.images[0]}
        alt={service.title}
        className="w-full h-72 object-cover"
      />

      <div className="bg-white p-5">
        <h1 className="text-2xl font-bold">{service.title}</h1>

        <div className="flex items-center gap-3 mt-3">
          <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full">
            {service.discount}% OFF
          </span>

          <span className="text-gray-500">{service.ttken}</span>
        </div>

        <div className="mt-5">
          <span className="text-4xl font-bold text-pink-600">
            ₹{service.price}
          </span>
        </div>

        <div className="mt-6">
          <h3 className="font-bold text-lg mb-2">Description</h3>

          <div
            className="text-gray-700 leading-7"
            dangerouslySetInnerHTML={{
              __html: service.sdesc,
            }}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4">
        <button
          onClick={addToCart}
          disabled={cartLoading}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-semibold"
        >
          {cartLoading ? "Adding..." : "Add To Cart"}
        </button>
      </div>
    </div>
  );
}
