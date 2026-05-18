 export default function Home() {

  const menuItems = [
    {
      name: "Mango Shake",
      desc: "Fresh creamy mango shake made with real Alphonso mangoes.",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Banana Shake",
      desc: "Rich banana smoothie blended with milk and ice cream.",
      price: "₹179",
      image:
        "https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Strawberry Shake",
      desc: "Sweet strawberry shake with premium creamy texture.",
      price: "₹229",
      image:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* NAVBAR */}

      <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-xl border-b border-white/10 z-50">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <h1 className="text-3xl font-black bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
            BLENDIFY
          </h1>

          <button className="px-5 py-2 rounded-full bg-gradient-to-r from-orange-400 to-pink-500 font-semibold hover:scale-105 transition duration-300">
            Order Now
          </button>

        </div>
      </nav>

      {/* HERO SECTION */}

      <section className="relative min-h-screen flex items-center px-6 pt-32">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ff7b0020,transparent_35%),radial-gradient(circle_at_bottom_left,#ff00aa20,transparent_35%)]"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">

          {/* LEFT */}

          <div>

            <p className="text-orange-400 uppercase tracking-[0.3em] mb-4">
              Premium Shakes
            </p>

            <h1 className="text-6xl md:text-7xl font-black leading-tight">

              Fresh
              <br />

              Fruit
              <br />

              <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
                Energy.
              </span>

            </h1>

            <p className="mt-8 text-white/60 text-lg max-w-xl leading-relaxed">
              Blendify serves premium fruit shakes crafted with fresh ingredients,
              creamy textures and aesthetic presentation.
            </p>

            <div className="flex gap-4 mt-10">

              <button className="px-7 py-4 rounded-2xl bg-gradient-to-r from-orange-400 to-pink-500 font-semibold hover:scale-105 transition duration-300 shadow-2xl">
                Explore Menu
              </button>

              <button className="px-7 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition duration-300">
                View Specials
              </button>

            </div>

            <div className="flex gap-10 mt-14">

              <div>
                <h2 className="text-3xl font-black">
                  20K+
                </h2>

                <p className="text-white/50 text-sm mt-1">
                  Happy Customers
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-black">
                  50+
                </h2>

                <p className="text-white/50 text-sm mt-1">
                  Premium Drinks
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}

          <div className="relative flex justify-center">

            <div className="absolute w-[400px] h-[400px] bg-pink-500/20 rounded-full blur-[120px] animate-pulse"></div>

            <img
              src="https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=1200&auto=format&fit=crop"
              alt="shake"
              className="relative z-10 w-[450px] rounded-[3rem] border border-white/10 shadow-[0_0_60px_rgba(255,0,128,0.4)] hover:scale-105 transition duration-700"
            />

          </div>

        </div>
      </section>

      {/* MENU SECTION */}

      <section className="py-28 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="mb-16">

            <p className="text-orange-400 uppercase tracking-[0.3em] mb-4">
              Signature Drinks
            </p>

            <h2 className="text-5xl font-black leading-tight">
              Blendify
              <br />
              Best Sellers
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {menuItems.map((item, index) => (

              <div
                key={index}
                className="group rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-3 transition duration-500"
              >

                <div className="overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-80 w-full object-cover group-hover:scale-110 transition duration-700"
                  />

                </div>

                <div className="p-7">

                  <div className="flex justify-between items-center mb-3">

                    <h3 className="text-2xl font-bold">
                      {item.name}
                    </h3>

                    <span className="text-orange-400 font-bold">
                      {item.price}
                    </span>

                  </div>

                  <p className="text-white/60">
                    {item.desc}
                  </p>

                  <button className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-orange-400 to-pink-500 font-semibold hover:opacity-90 transition duration-300">
                    Add To Cart
                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 py-10 text-center text-white/50">

        <h2 className="text-3xl font-black bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 bg-clip-text text-transparent mb-3">
          BLENDIFY
        </h2>

        <p>
          Mango Shake • Banana Shake • Strawberry Shake
        </p>

      </footer>

    </div>
  );
}