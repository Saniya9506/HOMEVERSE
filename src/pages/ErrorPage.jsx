import { Link } from "react-router-dom";

function ErrorPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center px-6">

      <div className="text-center">

        <h1 className="text-[140px] font-black text-cyan-400">
          404
        </h1>

        <h2 className="text-5xl font-bold text-white mt-2">
          Page Not Found
        </h2>

        <p className="text-gray-400 mt-6 max-w-xl mx-auto leading-8">
          Oops! The page you're looking for doesn't exist or has
          been moved. Let's get you back to HomeVerse.
        </p>

        <div className="flex justify-center gap-5 mt-10">

          <Link
            to="/"
            className="
            bg-cyan-500
            hover:bg-cyan-400
            px-8 py-4
            rounded-full
            text-white
            font-semibold
            transition
            "
          >
            🏠 Back to Home
          </Link>

          <Link
            to="/products"
            className="
            border border-white/20
            hover:bg-white
            hover:text-black
            px-8 py-4
            rounded-full
            text-white
            font-semibold
            transition
            "
          >
            Explore Products
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ErrorPage;