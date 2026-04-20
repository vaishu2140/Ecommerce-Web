import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const FALLBACK_IMAGE =
  "https://via.placeholder.com/600x400?text=Product+Image+Not+Available";

export default function ProductCard({ product }) {
  const [imgSrc, setImgSrc] = useState(product.image || FALLBACK_IMAGE);
  const { addToCart } = useCart();

  return (
    <article className="border rounded-lg p-4 hover:shadow-lg transition">
      <Link
        to={`/product/${product.id}`}
        className="block rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <img
          src={imgSrc}
          onError={() => setImgSrc(FALLBACK_IMAGE)}
          alt={product.title}
          className="h-40 w-full object-cover rounded"
          loading="lazy"
        />
        <h3 className="mt-2 font-semibold">{product.title}</h3>
      </Link>

      <p className="text-sm text-gray-500 capitalize">{product.category}</p>
      <p className="text-blue-600 font-bold mt-1">₹{product.price}</p>

      <button
        type="button"
        onClick={() => addToCart(product)}
        className="mt-2 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        Add to Cart
      </button>
    </article>
  );
}