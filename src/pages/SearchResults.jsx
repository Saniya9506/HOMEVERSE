import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

function SearchResults() {
  const { query } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function searchProducts() {
      try {
        const data = await getProducts();

        const filtered = data.filter((product) => {
          const search = query.toLowerCase();

          return (
            product.title.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search) ||
            product.brand?.toLowerCase().includes(search)
          );
        });

        setProducts(filtered);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    searchProducts();
  }, [query]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold">Searching...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto pt-32 px-8 pb-20">
        <h1 className="text-5xl font-bold mb-12">
          Search Results for "{query}"
        </h1>

        {products.length === 0 ? (
          <div className="text-center mt-20">
            <h2 className="text-3xl font-bold">
              No Products Found 😔
            </h2>

            <p className="text-gray-400 mt-4">
              Try another keyword.
            </p>
          </div>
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

export default SearchResults;