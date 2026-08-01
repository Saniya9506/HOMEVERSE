import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

function CategoryPage() {
  const { categoryName } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoryMap = {
    furniture: ["furniture"],
    electronics: [
      "smartphones",
      "laptops",
      "mobile-accessories",
      "tablets",
    ],
    "home-decor": ["home-decoration"],
    kitchen: ["kitchen-accessories", "groceries"],
    bathroom: ["beauty", "skin-care"],
    lighting: ["home-decoration"], // Temporary
  };

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();

        const filtered = data.filter((product) =>
          (categoryMap[categoryName] || []).includes(product.category)
        );

        setProducts(filtered);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [categoryName]);

  if (loading) {
    return (
      <h1 className="text-center text-4xl mt-20">
        Loading...
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="pt-32 max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold capitalize mb-12 text-white">
          {categoryName.replace("-", " ")}
        </h1>

        {products.length === 0 ? (
          <h2 className="text-2xl">
            No Products Found
          </h2>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default CategoryPage;