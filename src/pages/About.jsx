import { useState } from "react";

export default function About() {
  const [hours, setHours] = useState(8);
  const [type, setType] = useState("car");

  const rates = {
    car: 600,
    heavy: 900,
    mini: 700,
  };

  const daily = (hours / 4) * rates[type];
  const monthly = daily * 26;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-black to-blue-900 text-white">

      {/* HEADER */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-300">
          About Drivio Platform
        </h1>
        <p className="text-gray-300 mt-2">
          Trusted transport system for drivers & owners
        </p>
      </div>

      {/* CALCULATOR */}
      <div className="mt-10 max-w-md mx-auto bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl">

        <h2 className="text-center font-bold mb-4 text-blue-300">
          💰 Earnings Calculator
        </h2>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-3 bg-black/40 rounded mb-4"
        >
          <option value="car">Car</option>
          <option value="heavy">Heavy</option>
          <option value="mini">Mini Truck</option>
        </select>

        <div className="flex gap-2 mb-4">
          {[4, 8, 12].map((h) => (
            <button
              key={h}
              onClick={() => setHours(h)}
              className={`flex-1 p-2 rounded ${
                hours === h
                  ? "bg-blue-500 text-black font-bold"
                  : "bg-blue-500/20"
              }`}
            >
              {h} hrs
            </button>
          ))}
        </div>

        <div className="text-center space-y-2">
          <p>Daily Income: <span className="text-green-400">₹{daily}</span></p>
          <p>Monthly Income: <span className="text-blue-300">₹{monthly}</span></p>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <section className="mt-16 max-w-6xl mx-auto px-6">

        <h2 className="text-2xl text-blue-300 text-center mb-6">
          Driver & Owner Reviews ⭐
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <div className="bg-blue-500/10 p-4 rounded-xl">
            <p>“Stable daily income. Very useful.”</p>
            <p className="text-yellow-400">★★★★★</p>
            <p className="text-sm text-gray-400">Ravi - Driver</p>
          </div>

          <div className="bg-blue-500/10 p-4 rounded-xl">
            <p>“Easy booking system.”</p>
            <p className="text-yellow-400">★★★★★</p>
            <p className="text-sm text-gray-400">Kumar - Owner</p>
          </div>

          <div className="bg-blue-500/10 p-4 rounded-xl">
            <p>“Flexible work + fixed income.”</p>
            <p className="text-yellow-400">★★★★☆</p>
            <p className="text-sm text-gray-400">Suresh - Driver</p>
          </div>

        </div>
      </section>

      {/* WHY */}
      <div className="text-center mt-16 px-6 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-300">
          Why Drivio Works
        </h2>
        <p className="text-gray-300 mt-4">
          Transparent system. No hidden charges. Reliable income for drivers.
        </p>
      </div>

      {/* CTA */}
      <div className="text-center mt-16 pb-20">
        <a
          href="https://wa.me/91XXXXXXXXXX"
          className="bg-blue-600 px-8 py-3 rounded-full font-bold hover:scale-105 transition"
        >
          Join Now
        </a>
      </div>

    </div>
  );
}