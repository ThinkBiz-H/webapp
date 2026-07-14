import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const BASE_URL = "http://localhost/glamride/";

export default function HeroSlider({ banners = [] }) {
  if (!banners.length) return null;

  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3500 }}
      loop={banners.length > 1}
      className="rounded-b-3xl"
    >
      {banners.map((item) => (
        <SwiperSlide key={item.id}>
          <div className="relative h-[420px]">
            <img
              src={BASE_URL + item.img}
              alt={item.cat_name}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/30" />

            <div className="absolute left-8 bottom-12 text-white">
              <p className="text-lg font-medium">{item.cat_subtitle}</p>

              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                {item.cat_name || "The Glam Ride"}
              </h1>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
