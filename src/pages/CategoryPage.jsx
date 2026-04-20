import Category from "../components/Category";

const categories = [
  {
    title: "Men",
    image:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Women",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Electronics",
    image:
      "https://images.unsplash.com/photo-1468495244123-6c6f0f7e99f9?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Shoes",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Accessories",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=80",
  },
];

export default function CategoryPage() {
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-100 to-blue-300 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Browse by <span className="text-blue-600">Category</span>
        </h1>
        <p className="mt-3 text-lg">Choose a category and start exploring products.</p>
      </div>

      <section className="p-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((item) => (
            <Category key={item.title} title={item.title} image={item.image} />
          ))}
        </div>
      </section>
    </div>
  );
}