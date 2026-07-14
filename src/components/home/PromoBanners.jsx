const banners = [
  {
    id: 1,
    title: "Luxury Salon At Home",
    subtitle: "Up to 50% OFF",
    button: "Book Now",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1200",
    bg: "from-pink-100 to-rose-50",
  },
  {
    id: 2,
    title: "Korean Glow Ritual",
    subtitle: "Premium Skin Care",
    button: "Explore",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200",
    bg: "from-orange-100 to-amber-50",
  },
  {
    id: 3,
    title: "Bridal Makeup",
    subtitle: "Professional Artists",
    button: "View Packages",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200",
    bg: "from-purple-100 to-pink-100",
  },
];

export default function PromoBanners() {
  return (
    <section className="px-4 py-6 space-y-5">
      {banners.map((banner) => (
        <div
          key={banner.id}
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-r ${banner.bg} shadow-lg`}
        >
          <div className="grid grid-cols-2 items-center min-h-[190px]">
            <div className="p-6 z-10">
              <p className="text-sm text-gray-600 font-medium mb-2">
                {banner.subtitle}
              </p>

              <h2 className="text-3xl font-extrabold text-gray-900 leading-tight">
                {banner.title}
              </h2>

              <button className="mt-5 bg-black text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
                {banner.button}
              </button>
            </div>

            <div className="h-full flex justify-end items-end">
              <img
                src={banner.image}
                alt={banner.title}
                className="h-52 object-cover"
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
