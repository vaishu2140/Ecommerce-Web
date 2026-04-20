import Hero from "./components/Hero";
import Category from "./components/Category";
import ProductList from "./components/ProductList";

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Categories */}
      <section className="p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Category
            title="Men"
            image="https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=800&q=80"
          />
          <Category
            title="Women"
            image="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80"
          />
          <Category
            title="Electronics"
            image="https://images.unsplash.com/photo-1468495244123-6c6f0f7e99f9?auto=format&fit=crop&w=800&q=80"
          />
        </div>
      </section>

      {/* Products */}
      <section className="p-6 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Products</h2>
        <ProductList />
      </section>
    </div>
  );
}