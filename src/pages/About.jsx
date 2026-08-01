import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function About() {
  const features = [
    "Smart Shopping",
    "Wishlist",
    "Advanced Search",
    "Shopping Cart",
    "Premium Product Details",
    "Customer Reviews",
  ];

  const upcoming = [
    "AI Interior Designer",
    "3D Home Preview",
    "AR Furniture Placement",
    "Voice Shopping",
    "Smart Recommendations",
    "Live Order Tracking",
    "Multiple Payment Methods",
    "AI Customer Assistant",
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-8 pt-32 pb-20">

        {/* Hero */}

        <div className="text-center">

          <h1 className="text-6xl font-black">
            Welcome to
            <span className="text-cyan-400"> HomeVerse</span>
          </h1>

          <p className="text-gray-300 text-xl mt-8 max-w-3xl mx-auto leading-9">
            HomeVerse is more than an online store.
            We are building a modern ecosystem where technology,
            smart living and premium home experiences come together.
          </p>

        </div>

        {/* Vision */}

        <div className="mt-24">

          <h2 className="text-4xl font-bold mb-6">
            Our Vision
          </h2>

          <p className="text-gray-300 leading-9 text-lg">
            We believe every home deserves intelligent technology,
            elegant furniture and seamless digital experiences.
            Our mission is to create a platform where users can
            discover, explore and build their dream smart home
            with the help of AI and immersive technologies.
          </p>

        </div>

        {/* Current Features */}

        <div className="mt-24">

          <h2 className="text-4xl font-bold mb-10">
            Current Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {features.map((item) => (

              <div
                key={item}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-cyan-400 transition"
              >

                <div className="text-5xl mb-5">
                  ✅
                </div>

                <h3 className="text-2xl font-semibold">
                  {item}
                </h3>

              </div>

            ))}

          </div>

        </div>

        {/* Future Updates */}

        <div className="mt-24">

          <h2 className="text-4xl font-bold mb-10 text-cyan-400">
            Coming Soon
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {upcoming.map((item) => (

              <div
                key={item}
                className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-2xl p-6"
              >

                🚀 {item}

              </div>

            ))}

          </div>

        </div>

        {/* Roadmap */}

        <div className="mt-24">

          <h2 className="text-4xl font-bold mb-10">
            Project Roadmap
          </h2>

          <div className="space-y-5 text-lg">

            <p>✅ Smart Shopping Platform</p>
            <p>✅ Wishlist & Cart</p>
            <p>✅ Product Search</p>
            <p>✅ Premium Product Details</p>
            <p>⬜ AI Recommendation Engine</p>
            <p>⬜ 3D Smart Home Experience</p>
            <p>⬜ AR Product Preview</p>
            <p>⬜ Voice Assistant</p>
            <p>⬜ IoT Integration</p>

          </div>

        </div>

        {/* CTA */}

        <div className="mt-28 text-center">

          <h2 className="text-5xl font-bold">
            The Future Starts Here
          </h2>

          <p className="text-gray-300 mt-6 text-lg">
            Experience the next generation of smart living with HomeVerse.
          </p>

          <Link
            to="/products"
            className="inline-block mt-10 bg-cyan-500 hover:bg-cyan-400 px-10 py-4 rounded-full text-lg font-semibold transition"
          >
            Explore Collection →
          </Link>

        </div>

      </div>
    </div>
  );
}

export default About;