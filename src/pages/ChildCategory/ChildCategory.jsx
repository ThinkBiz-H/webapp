import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa";

const BASE_URL = "http://localhost/glamride/";

export default function ChildCategory() {
  const { catId, subcatId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [list, setList] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await axios.post(
      "/api/tcapi/s_child_list.php",
      {
        uid: "70",
        cid: catId,
        sid: subcatId,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    console.log(res.data);

    setList(res.data.Childcatdata || []);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow p-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)}>
          <FaArrowLeft />
        </button>

        <h2 className="text-xl font-bold">{location.state?.title}</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 p-4">
        {list.map((item) => (
          <div
            key={item.childcat_id}
            onClick={() =>
              navigate(`/package/${catId}/${subcatId}/${item.childcat_id}`)
            }
            className="bg-white rounded-xl shadow cursor-pointer overflow-hidden"
          >
            <img
              src={BASE_URL + item.img}
              className="w-full h-36 object-cover"
            />

            <div className="p-3">
              <h3 className="font-semibold">{item.title}</h3>

              <p className="text-pink-600 mt-2">{item.item_count} Services</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
