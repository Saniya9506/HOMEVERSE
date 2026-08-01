import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { Menu } from "lucide-react";

import SideBar from "./SideBar";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function handleSearch(e) {
    if (e.key !== "Enter") return;

    const value = search.trim();

    if (!value) return;

    navigate(`/search/${value}`);
    setSearch("");
  }

  return (
    <>
      <SideBar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      <nav className="fixed top-0 left-0 w-full bg-black/60 backdrop-blur-lg border-b border-white/10 z-50">
        <div className="max-w-[1500px] mx-auto h-20 px-8 flex items-center justify-between">

          {/* Left Section */}
          <div className="flex items-center gap-4">

            <button
              onClick={() => setSidebarOpen(true)}
              className="text-white hover:text-cyan-400 transition"
            >
              <Menu size={30} />
            </button>

            <Link to="/" className="flex items-center gap-3 group">

  <div
    className="
    w-12 h-12
    rounded-2xl
    bg-gradient-to-br
    from-cyan-400
    to-blue-600
    flex
    items-center
    justify-center
    shadow-lg
    shadow-cyan-500/30
    group-hover:scale-110
    transition-all
    duration-300
    "
  >

    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <path d="M3 10L12 3l9 7" />
      <path d="M5 9v11h14V9" />
      <path d="M9 20v-6h6v6" />
      <circle cx="18" cy="6" r="1.3" fill="white" />
      <path d="M18 7.5v2" />
      <path d="M16.8 8.6h2.4" />
    </svg>

  </div>

  <div>

    <h1
      className="
      text-3xl
      font-black
      tracking-wide
      text-white
      leading-none
      "
    >
      Home<span className="text-cyan-400">Verse</span>
    </h1>

    <p className="text-[10px] uppercase tracking-[3px] text-gray-400">
      Smart Living
    </p>

  </div>

</Link>

          </div>

          {/* Right Section */}
          <div className="flex items-center gap-5">

            <input
              type="text"
              placeholder="🔍 Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearch}
              className="w-160 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-300 outline-none focus:border-cyan-400 transition"
            />

            <Link
              to="/wishlist"
              className="text-white hover:text-pink-400 transition whitespace-nowrap"
            >
              ❤️ Wishlist ({wishlistItems.length})
            </Link>

            <Link
              to="/cart"
              className="text-white hover:text-cyan-400 transition whitespace-nowrap"
            >
              🛒 Cart ({cartCount})
            </Link>

            <button
              onClick={() =>
                toast.success(
                  "✨ Authentication module is under development. Stay tuned!"
                )
              }
              className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-2 rounded-full font-medium transition"
            >
              Sign In
            </button>

          </div>

        </div>
      </nav>
    </>
  );
}

export default Navbar;