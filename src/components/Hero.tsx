import Link from "next/link";

export default function Hero() {
  return (
    <section className="text-center pt-28 pb-20 px-6 bg-linear-to-br from-purple-50 via-pink-50 to-blue-50">
      <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
        Welcome to <span className="text-purple-600">BookMart</span>
      </h1>

      <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-8">
        Discover a world of stories, knowledge, and imagination.
        Browse through our wide collection of books and find your next favorite read.
      </p>

      <div className="flex justify-center gap-4">
        <Link
          href="/services"
          className="px-6 py-3 bg-purple-600 text-white rounded-xl shadow-lg hover:bg-purple-700 hover:-translate-y-1 transition"
        >
          Explore Books
        </Link>

        <Link
          href="/contact"
          className="px-6 py-3 bg-white border border-gray-300 rounded-xl shadow hover:shadow-lg hover:-translate-y-1 transition"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
