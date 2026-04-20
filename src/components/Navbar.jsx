import { useState } from "react";
import { Menu, X, ShoppingCart, User, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  const categories = ["men", "women", "electronics", "shoes", "accessories"];
  const linkClass =
    "hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded";

  return (
    <nav className="sticky top-0 bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          ShopEase
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <Link className={linkClass} to="/">
            Home
          </Link>
          <Link className={linkClass} to="/shop">
            Shop
          </Link>

          {/* 🔥 FIXED DROPDOWN */}
          <div className="relative group">
            <button
              type="button"
              className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
              aria-haspopup="menu"
            >
              Categories ▾
            </button>

            {/* Dropdown */}
            <div className="absolute top-full left-0 mt-1 w-44 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200 z-50">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/shop/${cat}`}
                  className="block px-4 py-2 hover:bg-gray-100 capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <Link className={linkClass} to="/categories">
            Categories
          </Link>
          <Link className={linkClass} to="/contact">
            Contact
          </Link>
        </div>

        {/* Icons */}
        <div className="hidden md:flex gap-4 items-center">
          <Link
            to="/shop"
            className="hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            aria-label="Search products"
          >
            <Search />
          </Link>
          <Link
            to="/cart"
            className="relative hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            aria-label={`Cart with ${itemCount} items`}
          >
            <ShoppingCart />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 text-xs min-w-5 h-5 px-1 rounded-full bg-blue-600 text-white grid place-items-center">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
            aria-label="Account"
          >
            <User />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col p-4 gap-3">
          <Link className={linkClass} to="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link className={linkClass} to="/shop" onClick={() => setOpen(false)}>
            Shop
          </Link>

          {/* Mobile Categories */}
          <div>
            <p className="font-semibold">Categories</p>
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/shop/${cat}`}
                className="block pl-4 py-1 capitalize hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                onClick={() => setOpen(false)}
              >
                {cat}
              </Link>
            ))}
          </div>

          <Link className={linkClass} to="/categories" onClick={() => setOpen(false)}>
            Categories
          </Link>
          <Link className={linkClass} to="/cart" onClick={() => setOpen(false)}>
            Cart ({itemCount})
          </Link>
          <Link className={linkClass} to="/contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}