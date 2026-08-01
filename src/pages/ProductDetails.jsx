import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");

  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProductById(id);
        setProduct(data);
        setSelectedImage(data.thumbnail);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <h1 className="text-4xl font-bold text-white">
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div
  className="
  min-h-screen
  bg-gradient-to-br
  from-slate-950
  via-[#071329]
  to-[#020617]
  text-white
  relative
  overflow-hidden
  "
>
      <Navbar />
      <div className="absolute top-40 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500/20 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-8 pt-32 pb-20">

        <div className="grid lg:grid-cols-2 gap-16">

          {/* LEFT */}

          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,.35)] p-8 ">

            <img
              src={selectedImage}
              alt={product.title}
              className="
              w-full
              h-[500px]
              object-contain
              rounded-2xl
              hover:scale-105
              transition-all
              duration-500"
            />

            <div className="flex gap-4 mt-6 overflow-x-auto">

              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt=""
                  onClick={() => setSelectedImage(image)}
                  className={`w-24 h-24 object-cover rounded-xl cursor-pointer border-2 transition
                    ${
                      selectedImage === image
                        ? "border-cyan-400"
                        : "border-transparent"
                    }`}
                />
              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div className=" bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,.35)] p-10">

            <p className="uppercase tracking-widest text-cyan-400">
              {product.category}
            </p>

            <h1 className="text-5xl font-bold mt-4">
              {product.title}
            </h1>

            <p className="text-yellow-400 text-xl mt-4">
              ⭐ {product.rating}
            </p>

            <h2 className="text-4xl font-bold mt-6 text-cyan-400">
              ${product.price}
            </h2>

            <div className="mt-4">

              <span className="bg-green-600 px-4 py-2 rounded-full">
                {product.discountPercentage}% OFF
              </span>

            </div>

            <p className="mt-6 text-gray-300 leading-8">
              {product.description}
            </p>

            <div className="mt-8 space-y-3">

              <p>
                <span className="font-semibold text-cyan-400">
                  Brand:
                </span>{" "}
                {product.brand}
              </p>

              <p>
                <span className="font-semibold text-cyan-400">
                  Stock:
                </span>{" "}
                {product.stock}
              </p>

              <p>
                <span className="font-semibold text-cyan-400">
                  Availability:
                </span>{" "}
                {product.availabilityStatus}
              </p>

            </div>

            <div className="flex gap-5 mt-10">

              <button
                onClick={() => {
                  addToCart(product);
                  toast.success("Added to Cart");
                }}
                className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-full transition"
              >
                🛒 Add to Cart
              </button>

              <button
                onClick={() => {
                  addToWishlist(product);
                  toast.success("Added to Wishlist");
                }}
                className="border border-pink-400 text-pink-400 px-8 py-4 rounded-full hover:bg-pink-500 hover:text-white transition"
              >
                ❤️ Wishlist
              </button>

              <button
                onClick={() =>
                  toast.success("Redirecting to Checkout...")
                }
                className="bg-green-500 hover:bg-green-400 px-8 py-4 rounded-full transition"
              >
                Buy Now
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Product Information */}

<div className="mt-20">

  <h2 className="text-4xl font-bold mb-8">
    Product Specifications
  </h2>

  <div className="bg-[#1e293b] rounded-3xl overflow-hidden">

    <div className="grid md:grid-cols-2">

      <div className="p-6 border-b border-white/10">
        <span className="text-cyan-400 font-semibold">Brand</span>
        <p>{product.brand}</p>
      </div>

      <div className="p-6 border-b border-white/10">
        <span className="text-cyan-400 font-semibold">Category</span>
        <p>{product.category}</p>
      </div>

      <div className="p-6 border-b border-white/10">
        <span className="text-cyan-400 font-semibold">SKU</span>
        <p>{product.sku}</p>
      </div>

      <div className="p-6 border-b border-white/10">
        <span className="text-cyan-400 font-semibold">Weight</span>
        <p>{product.weight} kg</p>
      </div>

      <div className="p-6 border-b border-white/10">
        <span className="text-cyan-400 font-semibold">Minimum Order</span>
        <p>{product.minimumOrderQuantity}</p>
      </div>

      <div className="p-6 border-b border-white/10">
        <span className="text-cyan-400 font-semibold">Availability</span>
        <p>{product.availabilityStatus}</p>
      </div>

    </div>

  </div>

</div>

<div className="mt-16">

  <h2 className="text-4xl font-bold mb-8">
    Shipping & Policies
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-[#1e293b] p-6 rounded-2xl">
      <h3 className="text-cyan-400 font-semibold mb-2">
        🚚 Shipping
      </h3>

      <p>
        {product.shippingInformation}
      </p>
    </div>

    <div className="bg-[#1e293b] p-6 rounded-2xl">
      <h3 className="text-cyan-400 font-semibold mb-2">
        🛡 Warranty
      </h3>

      <p>
        {product.warrantyInformation}
      </p>
    </div>

    <div className="bg-[#1e293b] p-6 rounded-2xl">
      <h3 className="text-cyan-400 font-semibold mb-2">
        🔄 Return Policy
      </h3>

      <p>
        {product.returnPolicy}
      </p>
    </div>

  </div>

</div>

<div className="mt-20">

  <h2 className="text-4xl font-bold mb-8">
    Customer Reviews
  </h2>

  <div className="space-y-6">

    {product.reviews?.map((review, index) => (

      <div
        key={index}
        className="bg-[#1e293b] p-6 rounded-2xl"
      >

        <div className="flex justify-between">

          <h3 className="font-bold">
            {review.reviewerName}
          </h3>

          <span className="text-yellow-400">
            ⭐ {review.rating}
          </span>

        </div>

        <p className="mt-4 text-gray-300">
          {review.comment}
        </p>

      </div>

    ))}

  </div>

</div>
    </div>
  );
}

export default ProductDetails;