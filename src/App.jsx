import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import SearchResults from "./pages/SearchResults";
import AllProducts from "./pages/AllProducts";
import About from "./pages/About";
import ErrorPage from "./pages/ErrorPage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/category/:categoryName"
          element={<CategoryPage />}
        />
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />
        <Route
        path="/cart"
        element={<Cart />}
        />
        <Route path="/wishlist" element={<Wishlist />}/>
        <Route path="/search/:query" element={<SearchResults />}/>
        <Route path="/products" element={<AllProducts />}/>
        <Route path="/about" element={<About />}/>
        <Route path="*" element={<ErrorPage />}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;