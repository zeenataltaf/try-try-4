import Navbar from "@/components/Navbar";

export default function About() {
  return (
    <main className="min-h-screen bg-linear-to-br from-purple-50 to-pink-50">
      <Navbar />

      <section className="pt-28 max-w-5xl mx-auto p-6 text-center">
        <h1 className="text-4xl font-bold mb-6">About BookMart</h1>

        <p className="text-lg text-gray-600 leading-relaxed">
          BookMart is your digital bookstore designed for readers who love
          discovering new stories. We provide thousands of books across genres,
          fast checkout, and a seamless reading experience.
        </p>
      </section>
    </main>
  );
}
