const services = [
  {
    id: 1,
    title: "Full Arms + Legs Wax",
    duration: "1 hr 15 mins",
    price: "₹899",
  },

  {
    id: 2,
    title: "Body Polishing",
    duration: "2 hr",
    price: "₹1899",
  },

  {
    id: 3,
    title: "Korean Mani",
    duration: "1 hr 55 mins",
    price: "₹1089",
  },

  {
    id: 4,
    title: "Hydra Facial",
    duration: "1 hr",
    price: "₹1499",
  },
];

export default function MostBooked() {
  return (
    <section className="bg-white mt-5 px-5 py-6">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold">Most Booked</h2>

        <button className="text-[#0C2752] font-semibold">View All</button>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-4">
        {services.map((item) => (
          <div
            key={item.id}
            className="min-w-[220px]
bg-white
rounded-3xl
shadow-md
overflow-hidden"
          >
            <div className="h-150 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">Image</span>
            </div>

            <div className="p-4">
              <h3 className="font-semibold">{item.title}</h3>

              <p className="text-sm text-gray-500 mt-2">{item.duration}</p>

              <div className="flex justify-between items-center mt-4">
                <h2 className="text-[#0C2752]">{item.price}</h2>

                <button
                  className="bg-[#0C2752]
text-white
px-4
py-2
rounded-full
text-sm"
                >
                  ADD
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
