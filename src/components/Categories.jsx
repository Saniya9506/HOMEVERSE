import { useNavigate } from "react-router-dom";

function Categories() {
  const navigate = useNavigate();

  const categories = [
    {
      title: "Furniture",
      slug: "furniture",
      image: "/images/furniture.png",
    },
    {
      title: "Electronics",
      slug: "electronics",
      image: "/images/electronics.png",
    },
    {
      title: "Home Decor",
      slug: "home-decor",
      image: "/images/decor.png",
    },
    {
      title: "Lighting",
      slug: "lighting",
      image: "/images/lighting.png",
    },
    {
      title: "Kitchen",
      slug: "kitchen",
      image: "/images/kitchen.png",
    },
    {
      title: "Bathroom",
      slug: "bathroom",
      image: "/images/bathroom.png",
    },
  ];

  return (
    <section className="bg-white py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4">
          Featured Categories
        </h2>

        <p className="text-center text-gray-600 mb-16 text-lg">
          Explore everything your home deserves.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((category) => (
            <div
              key={category.slug}
              onClick={() => navigate(`/category/${category.slug}`)}
              className="relative h-96 rounded-3xl overflow-hidden cursor-pointer group shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition duration-500"></div>

              <div className="absolute bottom-0 left-0 w-full p-6 flex justify-between items-center">
                <h3 className="text-white text-3xl font-bold">
                  {category.title}
                </h3>

                <span className="text-white text-4xl group-hover:translate-x-2 transition">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;