import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

const FALLBACK_IMAGE =
  "https://via.placeholder.com/800x500?text=Product+Image+Not+Available";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [imgSrc, setImgSrc] = useState(null);

  const product = useMemo(
    () => products.find((item) => item.id === Number(id)),
    [id]
  );

  if (!product) {
    return (
      <section className="p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="text-gray-600 mt-2">
          The requested product does not exist.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Back to Shop
        </Link>
      </section>
    );
  }

  const source = imgSrc || product.image || FALLBACK_IMAGE;

  return (
    <section className="p-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
      <div className="bg-white rounded-lg border p-4">
        <img
          src={source}
          alt={product.title}
          className="w-full h-80 object-cover rounded"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />
      </div>

      <div>
        <p className="text-sm text-gray-500 capitalize">{product.category}</p>
        <h1 className="text-3xl font-bold mt-1">{product.title}</h1>
        <p className="text-yellow-600 mt-2">Rating: {product.rating} / 5</p>
        <p className="text-xl text-blue-600 font-bold mt-3">₹{product.price}</p>
        <p className="text-gray-700 mt-4">{product.description}</p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Add to Cart
          </button>
          <Link
            to="/cart"
            className="border px-5 py-2 rounded hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Go to Cart
          </Link>
        </div>
      </div>
    </section>
  );
}
