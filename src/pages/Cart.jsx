import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto pt-32 px-8 pb-20">

        <h1 className="text-5xl font-bold mb-12">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center mt-32">
            <h2 className="text-3xl font-bold">
              🛒 Your Cart is Empty
            </h2>

            <p className="text-gray-400 mt-4">
              Add products to continue shopping.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-8">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 text-black flex flex-col md:flex-row justify-between items-center shadow-xl"
                >

                  {/* Left */}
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

                  {/* Right */}
                  <div className="flex flex-col items-center gap-5 mt-8 md:mt-0">

                    {/* Quantity */}

                    <div className="flex items-center border-2 border-yellow-400 rounded-full overflow-hidden">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-12 h-12 text-2xl hover:bg-gray-100"
                      >
                        −
                      </button>

                      <span className="w-12 text-center font-bold text-xl">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="w-12 h-12 text-2xl hover:bg-gray-100"
                      >
                        +
                      </button>

                    </div>

                    {/* Subtotal */}

                    <h3 className="font-bold text-xl">
                      Subtotal : $
                      {(item.price * item.quantity).toFixed(2)}
                    </h3>

                    {/* Remove */}

                    <button
                     onClick={() => {
                        removeFromCart(item.id);
                        toast.success("Product removed");
                    }}
                    className="bg-red-500 hover:bg-red-400 text-white px-6 py-2 rounded-full transition">
                         Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            {/* Bottom */}

            <div className="mt-16 bg-white rounded-3xl p-8 text-black flex flex-col md:flex-row justify-between items-center">

              <div>

                <h2 className="text-4xl font-bold">
                  Total : ${totalPrice.toFixed(2)}
                </h2>

                <p className="text-gray-500 mt-2">
                  Taxes & shipping calculated at checkout.
                </p>

              </div>

              <div className="flex gap-5 mt-8 md:mt-0">

                <button
                  onClick={() => {
                    clearCart();
                    toast.success("Cart cleared");
                }}
                  className="bg-red-500 hover:bg-red-400 text-white px-6 py-3 rounded-full"
                >
                  Clear Cart
                </button>

                <button
                  className="bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-3 rounded-full"
                >
                  Checkout
                </button>

              </div>

            </div>

          </>
        )}

      </div>
    </div>
  );
}

export default Cart;