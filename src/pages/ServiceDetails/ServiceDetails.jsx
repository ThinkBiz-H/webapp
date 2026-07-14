import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { getHomeData } from "../../services/homeService";

const BASE_URL = "http://localhost/glamride/";

export default function ServiceDetails() {
  const { catId } = useParams();
  const navigate = useNavigate();

  const [section, setSection] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const incomingCid = localStorage.getItem("cid");
    console.log("ServiceDetails incoming cid:", incomingCid);
    console.log("ServiceDetails route catId:", catId);

    if (catId) {
      localStorage.setItem("cid", catId);
      console.log(
        "ServiceDetails localStorage.cid after set:",
        localStorage.getItem("cid"),
      );
    }

    loadData();
  }, [catId]);

  const loadData = async () => {
    try {
      const data = await getHomeData();

      const service = data.ResultData.Subcat_section.find((item) => {
        return (
          item.subcat_data &&
          item.subcat_data.length > 0 &&
          String(item.subcat_data[0].cat_id) === String(catId)
        );
      });

      console.log("Selected Section =>", service);

      setSection(service || null);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  if (!section) {
    return (
      <div className="flex justify-center items-center h-screen">
        No Service Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}

      <div className="bg-white sticky top-0 shadow z-50">
        <div className="flex items-center gap-4 p-4">
          <button onClick={() => navigate(-1)}>
            <FaArrowLeft />
          </button>

          <div>
            <h2 className="text-xl font-bold">{section.cat_name}</h2>
            <p className="text-gray-500 text-sm">{section.cat_subtitle}</p>
          </div>
        </div>
      </div>

      {/* Sub Services */}

      <div className="grid grid-cols-2 gap-4 p-4">
        {section.subcat_data.map((item) => (
          <div
            key={item.subcat_id}
            className="bg-white rounded-xl shadow cursor-pointer overflow-hidden"
            onClick={() => {
              console.log("Clicked Item =>", item);
              console.log(item);
              console.log("Navigate Params =>", {
                catId,
                subcatId: item.subcat_id,
              });

              const outgoingCid = item.cat_id || catId;
              console.log("ServiceDetails outgoing cid:", outgoingCid);
              console.log(
                "ServiceDetails localStorage.cid before navigate:",
                localStorage.getItem("cid"),
              );

              navigate(`/package/${item.subcat_id}`, {
                state: {
                  title: item.title,
                  cid: outgoingCid,
                  sid: item.subcat_id,
                },
              });
            }}
          >
            <img
              src={BASE_URL + item.img}
              alt={item.title}
              className="w-full h-36 object-cover"
            />

            <div className="p-3">
              <h3 className="font-semibold">{item.title}</h3>

              <button className="mt-3 w-full bg-pink-600 text-white py-2 rounded-xl">
                View Packages
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
