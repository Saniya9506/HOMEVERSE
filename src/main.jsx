import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { Toaster } from "react-hot-toast";
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <WishlistProvider>
      <App />
      <Toaster position="top-right"
       toastOptions={{
      duration: 2500,
      style: {
        background: "#111827",
        color: "#fff",
        borderRadius: "12px",
      },
    }} />
    </WishlistProvider>
    </CartProvider>
  </React.StrictMode>
);
