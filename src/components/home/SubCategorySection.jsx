import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost/glamride/";

export default function SubCategorySection({ sections = [] }) {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 mt-6">
      {sections.map((section, index) => {
        const categoryId = section.subcat_data?.[0]?.cat_id;

        return (
          <div key={index}>
            <div className="flex justify-between items-center px-5 mb-4">
              <div>
                <h2 className="text-xl font-bold">{section.cat_name}</h2>
                <p className="text-gray-500 text-sm">{section.cat_subtitle}</p>
              </div>

              <button
                className="text-pink-600 font-semibold"
                onClick={() => {
                  if (!categoryId) return;

                  const incomingCid = localStorage.getItem("cid");
                  console.log("SubCategorySection ViewAll incoming cid:", incomingCid);
                  console.log("SubCategorySection ViewAll outgoing cid:", categoryId);

                  localStorage.setItem("cid", categoryId);
                  console.log(
                    "SubCategorySection ViewAll localStorage.cid after set:",
                    localStorage.getItem("cid"),
                  );

                  navigate(`/service/${categoryId}`, {
                    state: {
                      title: section.cat_name,
                      subcat_data: section.subcat_data,
                      cid: categoryId,
                    },
                  });
                }}
              >
                View All
              </button>
            </div>

            <div className="flex gap-4 overflow-x-auto px-5 scrollbar-hide">
              {section.subcat_data.slice(0, 4).map((item) => (
                <div
                  key={item.subcat_id}
                  onClick={() => {
                    if (!item.cat_id) return;

                    const incomingCid = localStorage.getItem("cid");
                    console.log("SubCategorySection Item incoming cid:", incomingCid);
                    console.log("SubCategorySection Item outgoing cid:", item.cat_id);

                    localStorage.setItem("cid", item.cat_id);
                    console.log(
                      "SubCategorySection Item localStorage.cid after set:",
                      localStorage.getItem("cid"),
                    );

                    navigate(`/package/${item.subcat_id}`, {
                      state: {
                        title: item.title,
                        cid: item.cat_id,
                        sid: item.subcat_id,
                      },
                    });
                  }}
                  className="min-w-[110px] text-center cursor-pointer"
                >
                  <img
                    src={BASE_URL + item.img}
                    alt={item.title}
                    className="w-24 h-24 rounded-2xl object-cover mx-auto shadow"
                  />

                  <p className="text-xs mt-2 font-medium">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
