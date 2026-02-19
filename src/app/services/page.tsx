import Navbar from "@/components/Navbar";

export default function Services() {
  const services = [
    { title: "Online Book Store", desc: "Browse thousands of books anytime." },
    { title: "Fast Delivery", desc: "Get books delivered quickly to your door." },
    { title: "Secure Payments", desc: "Multiple safe payment options." },
  ];

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50">
      <Navbar />

      <section className="pt-28 max-w-6xl mx-auto p-6 text-center">
        <h1 className="text-4xl font-bold mb-10">Our Services</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl shadow-lg bg-white transition hover:scale-105"
            >
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
