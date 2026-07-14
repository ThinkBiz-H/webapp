import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiMapPin,
  FiChevronDown,
  FiSearch,
  FiX,
  FiSmartphone,
  FiArrowRight,
} from "react-icons/fi";

import useLocation from "../../hooks/useLocation";
import { getHomeData } from "../../services/homeService";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const uid = user?.id || user?.uid || user?.UserLogin?.id || "";

  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAppBanner, setShowAppBanner] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (search.trim() === "") {
        setResults([]);
        return;
      }

      setLoading(true);

      try {
        const res = await getHomeData();

        const sections = res?.ResultData?.Subcat_section || [];

        const keyword = search.toLowerCase();

        const list = [];

        sections.forEach((section) => {
          const categoryMatch = section.cat_name
            .toLowerCase()
            .includes(keyword);

          section.subcat_data.forEach((item) => {
            const serviceMatch = item.title.toLowerCase().includes(keyword);

            if (categoryMatch || serviceMatch) {
              list.push({
                ...item,
                cat_name: section.cat_name,
                cat_id: item.cat_id,
              });
            }
          });
        });

        setResults(list);
      } catch (e) {
        console.log(e);
      }

      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="w-full">
      {/* App Download Banner - Redesigned */}
      {showAppBanner && (
        <div className="relative overflow-hidden bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2]">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative flex items-center justify-between px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
                <FiSmartphone className="text-xl text-white" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Get the Glamer Ride App
                </h3>
                <p className="text-[11px] text-white/80">
                  Book services faster & track in real-time
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="group relative overflow-hidden rounded-full px-5 py-1.5 bg-white text-[#FF4D6D] hover:shadow-lg transition-all duration-300">
                <span className="relative text-xs font-semibold flex items-center gap-1">
                  Get App
                  <FiArrowRight className="text-sm group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>

              <button
                onClick={() => setShowAppBanner(false)}
                className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors duration-200 text-white/70 hover:text-white"
              >
                <FiX className="text-lg" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Location & Search Section - Redesigned */}
      <div className="relative bg-gradient-to-br from-[#FFF8FA] via-white to-[#FFE5EC]/30 pb-8 border-b border-[#F1F5F9]">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFE5EC] rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FF4D6D] rounded-full blur-3xl opacity-5 translate-y-1/3 -translate-x-1/4"></div>

        <div className="relative px-6 pt-5">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-gradient-to-br from-[#FF4D6D]/10 to-[#FF85A2]/10">
                  <FiMapPin className="text-[#FF4D6D] text-lg" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-[#111827] text-base">
                      {location.city}
                    </h3>
                    <FiChevronDown className="text-[#6B7280] text-sm" />
                  </div>
                  <p className="text-xs text-[#6B7280] mt-0.5 truncate max-w-[200px]">
                    {location.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search Input - Premium Design */}
        <div className="px-6 mt-5 relative">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 blur-sm"></div>

            <div className="relative bg-white rounded-2xl flex items-center px-5 h-14 shadow-[0_2px_16px_rgba(0,0,0,0.06)] group-focus-within:shadow-[0_4px_24px_rgba(255,77,109,0.15)] transition-shadow duration-300 border-2 border-transparent group-focus-within:border-[#FF4D6D]/20">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for premium beauty services..."
                className="flex-1 bg-transparent outline-none text-[#111827] placeholder:text-[#9CA3AF] text-sm"
              />
              <div className="flex items-center gap-2">
                {search && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setResults([]);
                    }}
                    className="w-8 h-8 rounded-full hover:bg-[#FFF8FA] flex items-center justify-center text-[#6B7280] hover:text-[#FF4D6D] transition-colors duration-200"
                  >
                    <FiX className="text-sm" />
                  </button>
                )}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF4D6D] to-[#FF85A2] flex items-center justify-center shadow-lg shadow-[#FF4D6D]/20">
                  <FiSearch size={18} className="text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Search Results Dropdown - Premium Design */}
          {search.trim() !== "" && (
            <div className="absolute left-6 right-6 top-[72px] bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.12)] z-50 max-h-[420px] overflow-y-auto border border-[#F1F5F9] animate-fadeIn">
              {loading && (
                <div className="flex flex-col items-center justify-center p-8 space-y-3">
                  <div className="w-8 h-8 border-3 border-[#FFE5EC] border-t-[#FF4D6D] rounded-full animate-spin"></div>
                  <p className="text-sm text-[#6B7280]">
                    Searching services...
                  </p>
                </div>
              )}

              {!loading && results.length === 0 && (
                <div className="flex flex-col items-center justify-center p-8 space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-[#FFF8FA] flex items-center justify-center">
                    <FiSearch className="text-2xl text-[#9CA3AF]" />
                  </div>
                  <p className="text-sm font-medium text-[#111827]">
                    No services found
                  </p>
                  <p className="text-xs text-[#6B7280]">
                    Try adjusting your search terms
                  </p>
                </div>
              )}

              {!loading && results.length > 0 && (
                <div className="p-2">
                  <p className="text-xs font-medium text-[#6B7280] px-3 py-2 uppercase tracking-wider">
                    {results.length} service{results.length > 1 ? "s" : ""}{" "}
                    found
                  </p>
                  {results.map((item) => (
                    <div
                      key={item.subcat_id}
                      onClick={() => {
                        navigate(`/package/${item.subcat_id}`, {
                          state: {
                            title: item.title,
                            cid: item.cat_id,
                            sid: item.subcat_id,
                          },
                        });

                        setSearch("");
                        setResults([]);
                      }}
                      className="group flex items-center gap-4 p-3 rounded-xl hover:bg-gradient-to-r hover:from-[#FFF8FA] hover:to-[#FFE5EC]/30 cursor-pointer transition-all duration-200"
                    >
                      <div className="relative flex-shrink-0">
                        <div className="absolute -inset-1 bg-gradient-to-r from-[#FF4D6D] to-[#FF85A2] rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-sm"></div>
                        <img
                          src={`http://localhost/glamride/${item.img}`}
                          alt={item.title}
                          className="relative w-14 h-14 rounded-xl object-cover bg-[#FFF8FA]"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-[#111827] group-hover:text-[#FF4D6D] transition-colors duration-200 truncate">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FFE5EC] text-[#FF4D6D] text-[10px] font-medium">
                            {item.cat_name}
                          </span>
                        </div>
                      </div>

                      <div className="w-9 h-9 rounded-full bg-[#FFF8FA] group-hover:bg-[#FFE5EC] flex items-center justify-center text-[#6B7280] group-hover:text-[#FF4D6D] transition-all duration-200">
                        <FiSearch className="text-sm" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
