import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import ProductList from "../components/ProductList";
// import products from "../data/products";

const ALL_CATEGORIES = "all";

export default function Shop() {
  const { category: categoryFromRoute } = useParams();
  const [selectedCategory, setSelectedCategory] = useState(
    categoryFromRoute || ALL_CATEGORIES
  );
  const [sortBy, setSortBy] = useState("default");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const categories = useMemo(
    () => [ALL_CATEGORIES, ...new Set(products.map((item) => item.category))],
    []
  );

  useEffect(() => {
    setSelectedCategory(categoryFromRoute || ALL_CATEGORIES);
  }, [categoryFromRoute]);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timeout);
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== ALL_CATEGORIES) {
      result = result.filter((product) => product.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase().trim();
      result = result.filter((product) =>
        `${product.title} ${product.category}`.toLowerCase().includes(query)
      );
    }

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [selectedCategory, sortBy, searchTerm]);

  return (
    <div>
      <div className="bg-gradient-to-r from-blue-100 to-blue-300 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Explore Our <span className="text-blue-600">Shop</span>
        </h1>
        <p className="mt-4 text-lg">Find the best products at unbeatable prices</p>
      </div>

      <section className="p-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold capitalize">
              {selectedCategory === ALL_CATEGORIES
                ? "All Products"
                : `${selectedCategory} products`}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Showing {filteredProducts.length} result
              {filteredProducts.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Search products"
            />

            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 capitalize"
              aria-label="Filter by category"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="capitalize">
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="border p-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-label="Sort products"
            >
              <option value="default">Sort By</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        <ProductList items={filteredProducts} isLoading={isLoading} />
      </section>
    </div>
  );
}