import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "cod",
  });

  const shipping = cartItems.length ? 99 : 0;
  const total = subtotal + shipping;
  const isDisabled = !cartItems.length || orderPlaced;

  const itemSummary = useMemo(
    () => {
      const count = cartItems.reduce((total, item) => total + item.quantity, 0);
      return `${count} item${count === 1 ? "" : "s"}`;
    },
    [cartItems]
  );

  const onFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (isDisabled) return;
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <section className="p-6 max-w-3xl mx-auto text-center">
        <h1 className="text-3xl font-bold">Order placed successfully</h1>
        <p className="text-gray-600 mt-3">
          Thank you, {formData.fullName || "Customer"}. Your order is confirmed.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="p-6 max-w-6xl mx-auto grid lg:grid-cols-[2fr_1fr] gap-6">
      <form onSubmit={onSubmit} className="border rounded-lg p-5 space-y-4">
        <h1 className="text-3xl font-bold">Checkout</h1>

        <input
          name="fullName"
          value={formData.fullName}
          onChange={onFieldChange}
          required
          placeholder="Full Name"
          className="w-full border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        />
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={onFieldChange}
          required
          placeholder="Email Address"
          className="w-full border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        />
        <input
          name="phone"
          value={formData.phone}
          onChange={onFieldChange}
          required
          placeholder="Phone Number"
          className="w-full border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        />
        <textarea
          name="address"
          value={formData.address}
          onChange={onFieldChange}
          required
          placeholder="Full Delivery Address"
          rows={4}
          className="w-full border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        />

        <div className="grid sm:grid-cols-2 gap-3">
          <input
            name="city"
            value={formData.city}
            onChange={onFieldChange}
            required
            placeholder="City"
            className="w-full border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          />
          <input
            name="pincode"
            value={formData.pincode}
            onChange={onFieldChange}
            required
            placeholder="Pincode"
            className="w-full border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          />
        </div>

        <fieldset className="border rounded p-3">
          <legend className="px-1 text-sm text-gray-600">Payment Method</legend>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paymentMethod"
              value="cod"
              checked={formData.paymentMethod === "cod"}
              onChange={onFieldChange}
            />
            Cash on Delivery
          </label>
          <label className="flex items-center gap-2 mt-2">
            <input
              type="radio"
              name="paymentMethod"
              value="online"
              checked={formData.paymentMethod === "online"}
              onChange={onFieldChange}
            />
            UPI / Card (demo)
          </label>
        </fieldset>

        <button
          type="submit"
          disabled={isDisabled}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Place Order
        </button>
      </form>

      <aside className="border rounded-lg p-4 h-fit">
        <h2 className="text-xl font-bold">Order Summary</h2>
        <p className="text-gray-600 text-sm mt-1">{itemSummary}</p>
        <div className="mt-4 space-y-2 text-gray-700">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.title} x {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>₹{shipping}</span>
          </div>
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>
      </aside>
    </section>
  );
}
