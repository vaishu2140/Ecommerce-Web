export default function Contact() {
  const onSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div>
      {/* Hero Section (same style as Home) */}
      <div className="bg-gradient-to-r from-blue-100 to-blue-300 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">
          Get in <span className="text-blue-600">Touch</span>
        </h1>
        <p className="mt-4 text-lg">
          We'd love to hear from you. Reach out anytime!
        </p>
      </div>

      {/* Contact Section */}
      <section className="p-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
        
        {/* Left - Contact Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Contact Information</h2>

          <p className="mb-3">
            📍 Address: Pune, Maharashtra, India
          </p>
          <p className="mb-3">
            📧 Email: support@shopease.com
          </p>
          <p className="mb-3">
            📞 Phone: +91 98765 43210
          </p>

          <div className="mt-6">
            <h3 className="font-semibold mb-2">Business Hours</h3>
            <p>Mon - Fri: 9 AM - 6 PM</p>
            <p>Sat: 10 AM - 4 PM</p>
          </div>
        </div>

        {/* Right - Contact Form */}
        <form onSubmit={onSubmit} className="bg-white shadow-lg p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Send Message</h2>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-2 mb-3 rounded"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-2 mb-3 rounded"
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full border p-2 mb-3 rounded"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}