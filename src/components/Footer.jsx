import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-6 mt-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-4">
        <div>
          <h2 className="font-bold">ShopEase</h2>
          <p>Best shopping experience</p>
        </div>

        <div>
          <h3 className="font-semibold">Links</h3>
          <Link to="/shop" className="block hover:text-blue-300">
            Shop
          </Link>
          <Link to="/categories" className="block hover:text-blue-300">
            Categories
          </Link>
          <Link to="/contact" className="block hover:text-blue-300">
            Contact
          </Link>
        </div>

        <div>
          <h3>Contact</h3>
          <p>Email: support@shop.com</p>
        </div>
      </div>
    </footer>
  );
}