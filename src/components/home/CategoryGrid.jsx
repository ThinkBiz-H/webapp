import { useNavigate } from "react-router-dom";

export default function CategoryGrid({ categories = [] }) {
  const navigate = useNavigate();

  return (
    <section className="bg-white rounded-t-[35px] -mt-6 relative z-20 px-5 py-6">
      <h2 className="text-xl font-bold mb-5">Explore Categories</h2>

      <div className="grid grid-cols-4 gap-5">
        {categories.map((item) => (
          <div
            key={item.cat_id}
            onClick={() => navigate(`/service/${item.cat_id}`)}
            className="cursor-pointer flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-2xl overflow-hidden shadow">
              <img
                src={`http://localhost/glamride/${item.cat_img}`}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-xs mt-2 text-center font-medium">
              {item.cat_name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
