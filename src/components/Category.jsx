import { Link } from "react-router-dom";

const FALLBACK_IMAGE =
  "https://via.placeholder.com/600x400?text=Category+Image+Not+Available";

export default function Category({ title, image }) {
  return (
    <Link
      to={`/shop/${title.toLowerCase()}`}
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
    >
      <div className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer group">
        <img
          src={image || FALLBACK_IMAGE}
          alt={title}
          className="w-full h-52 object-cover transform group-hover:scale-110 transition duration-500"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-white text-xl font-bold">{title}</h2>
        </div>

      </div>
    </Link>
  );
}