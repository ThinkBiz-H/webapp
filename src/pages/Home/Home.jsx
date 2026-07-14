import { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import HeroSlider from "../../components/home/HeroSlider";
import CategoryGrid from "../../components/home/CategoryGrid";
import PromoBanners from "../../components/home/PromoBanners";
import SubCategorySection from "../../components/home/SubCategorySection";
import BottomNavbar from "../../components/BottomNavbar"; // ✅ Add this
import { getHomeData } from "../../services/homeService";

export default function Home() {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHome();
  }, []);

  const loadHome = async () => {
    try {
      setLoading(true);

      const res = await getHomeData();

      if (res?.ResponseCode === "200") {
        setHomeData(res.ResultData);
      } else {
        console.log(res?.ResponseMsg);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <h2 className="text-lg font-semibold">Loading...</h2>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {" "}
      {/* ✅ Bottom navbar ke liye space */}
      <Navbar />
      <HeroSlider banners={homeData?.Banner || []} />
      <CategoryGrid categories={homeData?.Catlist || []} />
      <PromoBanners />
      <SubCategorySection sections={homeData?.Subcat_section || []} />
    </div>
  );
}
