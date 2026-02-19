import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const books = [
    "/book1.jfif",
    "/book2.jfif",
    "/book3.jfif",
    "/book4.jpg",
    "/book5.jfif",
    "/book6.webp",
  ];

  return (
    <main className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-blue-50">

      {/* HERO */}
      <section className="text-center pt-24 pb-16 px-6">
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

      {/* BOOK GRID */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-center mb-10">
          Featured Books
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {books.map((src, index) => (
            <div
              key={index}
              className="group rounded-2xl overflow-hidden shadow-lg bg-white transition transform hover:scale-105 hover:shadow-2xl"
            >
              <Image
                src={src}
                alt={`Book ${index + 1}`}
                width={600}
                height={400}
                className="w-full h-60 object-cover"
              />

              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">
                  Book Collection {index + 1}
                </h3>
                <p className="text-gray-600 text-sm">
                  Discover engaging stories and insightful reads.
                </p>

                <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-purple-600 text-white text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Join the BookMart Community
        </h2>
        <p className="mb-6">
          Sign up today and get updates on new arrivals, discounts, and events.
        </p>

        <Link
          href="/about"
          className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold shadow hover:shadow-lg hover:-translate-y-1 transition"
        >
          Learn More About Us
        </Link>
      </section>
    </main>
  );
}
