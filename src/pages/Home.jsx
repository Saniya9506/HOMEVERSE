import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BackgroundSlider from "../components/BackgroundSlider";
import SearchBar from "../components/SearchBar";
import Categories from "../components/Categories";
import ProductGrid from "../components/ProductGrid";

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const productsRef = useRef(null);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);

    setTimeout(() => {
      productsRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* Background */}
      <BackgroundSlider />

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center text-white px-6">

        <p className="uppercase tracking-[8px] text-cyan-400 text-sm">
          SMART LIVING EXPERIENCE
        </p>

        <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight">
          Everything Your <br />
          <span className="text-cyan-400">Home Deserves</span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg text-gray-300 leading-8">
          Discover premium furniture, smart electronics,
          modern lighting, home décor, and everything you need
          to create a smarter and more beautiful home.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-5">

         <Link to="/products" 
         className="bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-full transition">
         Explore Collection →
        </Link>
          <Link to="/about"
          className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
          Learn More
          </Link>

        </div>

      </section>

      {/* Categories */}
      <Categories
        setSelectedCategory={handleCategorySelect}
      />
      <ProductGrid />
    </div>
  );
}

export default Home;