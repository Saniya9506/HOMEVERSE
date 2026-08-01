import Navbar from "../components/Navbar";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

function Wishlist() {
  const {
    wishlistItems,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  function moveToCart(product) {
    addToCart(product);
    removeFromWishlist(product.id);
    toast.success("Moved to Cart 🛒");
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto pt-32 px-8 pb-20">

        <h1 className="text-5xl font-bold mb-12">
          ❤️ My Wishlist
        </h1>

        {wishlistItems.length === 0 ? (
          <div className="text-center mt-24">
            <h2 className="text-3xl font-bold">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-400 mt-4">
              Save your favourite products here.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-8">

              {wishlistItems.map((item) => (

                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 text-black flex flex-col md:flex-row justify-between items-center shadow-xl"
                >

                  <div className="flex items-center gap-6">

                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-36 h-36 rounded-2xl object-cover"
                    />

                    <div>

                      <h2 className="text-2xl font-bold">
                        {item.title}
                      </h2>

                      <p className="text-gray-500 mt-2">
                        {item.category}
                      </p>

                      <p className="text-cyan-600 text-2xl font-bold mt-3">
                        ${item.price}
                      </p>

                    </div>

                  </div>

                  <div className="flex gap-4 mt-8 md:mt-0">

                    <button
                      onClick={() => moveToCart(item)}
                      className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-3 rounded-full transition"
                    >
                      Move to Cart
                    </button>

                    <button
                      onClick={() => {
                        removeFromWishlist(item.id);
                        toast.success("Removed from Wishlist");
                      }}
                      className="bg-red-500 hover:bg-red-400 text-white px-6 py-3 rounded-full transition"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            <div className="mt-12 flex justify-end">

              <button
                onClick={() => {
                  clearWishlist();
                  toast.success("Wishlist Cleared");
                }}
                className="bg-red-500 hover:bg-red-400 text-white px-6 py-3 rounded-full"
              >
                Clear Wishlist
              </button>

            </div>

          </>
        )}

      </div>
    </div>
  );
}

export default Wishlist;