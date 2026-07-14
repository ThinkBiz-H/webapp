import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { getServiceBySubCategory } from "../../services/homeService";

const BASE_URL = "http://localhost/glamride/";

export default function PackageDetails() {
  const { subcatId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const storedCid = localStorage.getItem("cid");
  const categoryId =
    location.state?.cid ||
    (storedCid && storedCid !== "undefined" && storedCid !== "null" ? storedCid : "") ||
    "";

  useEffect(() => {
    if (categoryId) {
      localStorage.setItem("cid", categoryId);
    }

    loadPackages();
  }, [subcatId, categoryId]);

  const loadPackages = async () => {
    try {
      console.log("=================================");
      console.log("subcatId =>", subcatId);

      const data = await getServiceBySubCategory(subcatId);

      console.log("API Response =>", data);
      console.log("Services =>", data?.services);
      console.log("Length =>", data?.services?.length);

      setPackages(data?.services || []);
    } catch (err) {
      console.error("API Error =>", err);
    } finally {
      setLoading(false);
    }
  };

  console.log("Packages State =>", packages);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="bg-white shadow sticky top-0 z-50">
        <div className="flex items-center gap-4 p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center"
          >
            <FaArrowLeft className="text-pink-600" />
          </button>

          <h1 className="text-xl font-bold">
            {location.state?.title || "Packages"}
          </h1>
        </div>
      </div>

      {packages.length === 0 ? (
        <div className="text-center mt-20 text-red-500 text-xl font-bold">
          No Packages Found
        </div>
      ) : (
        <div className="p-4 space-y-5">
          {packages.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow overflow-hidden"
            >
              <img
                src={BASE_URL + item.img}
                alt={item.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-bold">{item.title}</h2>

                <div className="flex items-center gap-3 mt-3">
                  <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm">
                    {item.discount}% OFF
                  </span>

                  <span className="text-gray-500">Qty : {item.mqty}</span>
                </div>

                <div className="mt-4">
                  <span className="text-3xl font-bold text-pink-600">
                    ₹{item.price}
                  </span>
                </div>

                <button
                  onClick={() => {
                    const itemCategoryId = categoryId || item.mid;

                    console.log("CID =", itemCategoryId);
                    console.log(item);

                    if (!itemCategoryId) return;

                    localStorage.setItem("cid", itemCategoryId);

                    navigate(`/package-detail/${item.id}`, {
                      state: {
                        cid: itemCategoryId,
                        sid: subcatId,
                      },
                    });
                  }}
                  className="w-full mt-5 bg-pink-600 text-white py-3 rounded-xl"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
