import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-blue-100 to-blue-300 h-[80vh] flex items-center justify-center text-center">
      <div>
        <h1 className="text-4xl md:text-6xl font-bold">
          Discover the <span className="text-blue-600">Latest Trends</span>
        </h1>
        <p className="mt-4 text-lg">
          Shop the best products at unbeatable prices
        </p>

        <div className="mt-6 flex gap-4 justify-center">
          <Link
            to="/shop"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Shop Now
          </Link>
          <Link
            to="/categories"
            className="border px-6 py-2 rounded hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Explore Deals
          </Link>
        </div>
      </div>
    </div>
  );
}