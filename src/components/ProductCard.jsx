import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useWishlist } from "../context/WishlistContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
function ProductCard({ product }) {

  const navigate = useNavigate();
  const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();

const isWishlisted = wishlistItems.some(
  (item) => item.id === product.id
);

function handleWishlist() {
  if (isWishlisted) {
    removeFromWishlist(product.id);
    toast.success("Removed from Wishlist ❤️");
  } else {
    addToWishlist(product);
    toast.success("Added to Wishlist ❤️");
  }
}
  return (
    <div className=" relative bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-64 object-cover"
      />
      <button
  onClick={handleWishlist}
  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition"
>
  {isWishlisted ? (
    <FaHeart className="text-red-500 text-xl" />
  ) : (
    <FaRegHeart className="text-gray-600 text-xl" />
  )}
</button>


      <div className="p-5">

        <h3 className="text-xl font-bold text-gray-900">
          {product.title}
        </h3>

        <p className="text-gray">
          {product.category}
        </p>

        <div className="flex justify-between items-center mt-5">

          <span className="text-cyan-600 text-xl font-bold">
            ${product.price}
          </span>

          <button
          onClick={() => navigate(`/product/${product.id}`)}
          className="bg-cyan-500 text-white px-4 py-2 rounded-full hover:bg-cyan-400 transition"
          >
          View
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;