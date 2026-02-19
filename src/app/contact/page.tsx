import Navbar from "@/components/Navbar";

export default function Contact() {
  return (
    <main className="min-h-screen bg-linear-to-br from-pink-50 to-purple-50">
      <Navbar />

      <section className="pt-28 max-w-4xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-8">Contact Us</h1>

        <form className="bg-white shadow-xl rounded-2xl p-8 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            placeholder="Your Message"
            className="w-full p-3 border rounded-lg h-32"
          />

          <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition">
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
