import ProductCard from "./ProductCard";
import products from "../data/products";

export default function ProductList({ items = products, isLoading = false }) {
  if (isLoading) {
    return (
      <div className="border border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
        Loading products...
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="border border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
        No products found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}