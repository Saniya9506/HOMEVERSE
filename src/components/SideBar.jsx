import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function SideBar({ open, setOpen }) {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const menuItems = [
    {
      title: "Home",
      path: "/",
      icon: "🏠",
    },
    {
      title: "Furniture",
      path: "/category/furniture",
      icon: "🛋",
    },
    {
      title: "Electronics",
      path: "/category/electronics",
      icon: "💻",
    },
    {
      title: "Home Decor",
      path: "/category/home-decor",
      icon: "🖼",
    },
    {
      title: "Kitchen",
      path: "/category/kitchen",
      icon: "🍽",
    },
    {
      title: "Bathroom",
      path: "/category/bathroom",
      icon: "🚿",
    },
  ];

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-80 bg-[#0f172a] text-white shadow-2xl z-50 transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">

          <h1 className="text-3xl font-bold tracking-wide">
            HomeVerse
          </h1>

          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            <X size={26} />
          </button>

        </div>

        {/* Menu */}
        <div className="px-5 py-6">

          <p className="text-gray-400 text-sm uppercase mb-5 tracking-widest">
            Navigation
          </p>

          <div className="space-y-2">

            {menuItems.map((item) => (
              <Link
                key={item.title}
                to={item.path}
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-cyan-500 hover:text-white transition duration-300"
              >
                <span className="text-xl">
                  {item.icon}
                </span>

                <span className="text-lg">
                  {item.title}
                </span>
              </Link>
            ))}

          </div>

          <hr className="my-8 border-white/10" />

          <p className="text-gray-400 text-sm uppercase mb-5 tracking-widest">
            My Account
          </p>

          <div className="space-y-2">

            <Link
              to="/wishlist"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-pink-500 transition"
            >
              <span>❤️ Wishlist</span>

              <span className="bg-white text-black rounded-full px-3 py-1 text-sm font-bold">
                {wishlistItems.length}
              </span>
            </Link>

            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-cyan-500 transition"
            >
              <span>🛒 Cart</span>

              <span className="bg-white text-black rounded-full px-3 py-1 text-sm font-bold">
                {cartCount}
              </span>
            </Link>

          </div>

        </div>

        {/* Footer */}
        <div className="absolute bottom-6 left-0 w-full px-6">

          <div className="border-t border-white/10 pt-5 text-center text-gray-400 text-sm">
            HomeVerse v1.0
          </div>

        </div>

      </aside>
    </>
  );
}

export default SideBar;