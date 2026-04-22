import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const { cartItems, addToCart, decreaseQuantity, removeFromCart, subtotal } =
    useCart();

  if (!cartItems.length) {
    return (
      <section className="p-6 max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <p className="text-gray-600 mt-2">Add some products to continue shopping.</p>
        <Link
          to="/shop"
          className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Explore Shop
        </Link>
      </section>
    );
  }

  return (
    <section className="p-6 max-w-5xl mx-auto grid lg:grid-cols-[2fr_1fr] gap-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Shopping Cart</h1>

        {cartItems.map((item) => (
          <article
            key={item.id}
            className="border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-sm text-gray-500 capitalize">{item.category}</p>
              <p className="text-blue-600 font-semibold mt-1">₹{item.price}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => decreaseQuantity(item.id)}
                className="border px-3 py-1 rounded hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label={`Decrease quantity of ${item.title}`}
              >
                -
              </button>
              <span className="min-w-6 text-center">{item.quantity}</span>
              <button
                type="button"
                onClick={() => addToCart(item)}
                className="border px-3 py-1 rounded hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label={`Increase quantity of ${item.title}`}
              >
                +
              </button>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                className="ml-2 text-red-600 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded px-2 py-1"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>

      <aside className="border rounded-lg p-4 h-fit">
        <h2 className="text-xl font-bold">Order Summary</h2>
        <div className="mt-4 flex justify-between text-gray-700">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <div className="mt-2 flex justify-between text-gray-700">
          <span>Shipping</span>
          <span>₹99</span>
        </div>
        <div className="mt-4 pt-4 border-t flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>₹{subtotal + 99}</span>
        </div>

        <Link
          to="/checkout"
          className="block mt-5 text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Proceed to Checkout
        </Link>
      </aside>
    </section>
  );
}
