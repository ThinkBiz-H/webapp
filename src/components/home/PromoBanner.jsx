export default function PromoBanner() {
  return (
    <section className="px-5 mt-6">
      <div
        className="
        relative
        overflow-hidden
        rounded-[28px]
        h-[420px]
        bg-gradient-to-br
        from-[#8B5E34]
        via-[#A06B3B]
        to-[#D2A679]
        shadow-xl
        "
      >
        {/* Background */}

        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-72 h-72 bg-white rounded-full -left-16 -top-16"></div>
          <div className="absolute w-80 h-80 bg-white rounded-full -right-24 bottom-0"></div>
        </div>

        {/* Content */}

        <div className="relative z-20 p-8">
          <p className="text-white text-2xl font-light italic">
            More Relaxation,
          </p>

          <h2 className="text-white text-5xl font-bold leading-tight mt-2">
            More Savings
          </h2>

          <div
            className="
            mt-8
            inline-block
            border
            border-white/40
            rounded-2xl
            px-8
            py-5
            backdrop-blur-sm
            bg-white/10"
          >
            <h3 className="text-white text-3xl font-semibold">
              Spa Multisession
            </h3>

            <button
              className="
              mt-5
              bg-white
              text-[#7b4d22]
              font-bold
              px-10
              py-3
              rounded-full
              hover:scale-105
              duration-300"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Dummy Image */}

        <img
          src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200"
          className="
          absolute
          bottom-0
          right-0
          h-[320px]
          object-cover"
        />

        {/* Offers */}

        <div
          className="
          absolute
          bottom-5
          left-5
          right-5
          grid
          grid-cols-3
          gap-4"
        >
          {[
            {
              price: "₹300",
              text: "2 Sessions",
            },
            {
              price: "₹700",
              text: "4 Sessions",
            },
            {
              price: "₹1500",
              text: "6 Sessions",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="
              bg-[#7b4d22]
              rounded-3xl
              text-center
              py-5
              text-white"
            >
              <p className="text-sm opacity-70">UPTO</p>

              <h2 className="text-4xl font-bold mt-2">{item.price}</h2>

              <p className="text-xl font-semibold mt-2">OFF</p>

              <p className="text-sm opacity-70 mt-2">On {item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
