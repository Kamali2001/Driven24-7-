import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen text-white bg-gradient-to-br from-blue-950 via-black to-blue-900">

      {/* HERO */}
      <section className="text-center px-6 pt-24 pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold text-blue-300"
        >
          Drive. Earn. Grow 🚀
        </motion.h1>

        <p className="text-gray-300 mt-5 text-lg max-w-2xl mx-auto">
          India’s smart transport platform for drivers & vehicle owners.
          Simple bookings, fixed earnings, trusted system.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/about"
            className="bg-blue-600 px-8 py-3 rounded-full font-bold hover:scale-105 transition"
          >
            Start Earning
          </Link>

          <Link
            to="/sender"
            className="border border-blue-500 px-8 py-3 rounded-full hover:bg-blue-500/20"
          >
            Book Vehicle
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-6 px-6 max-w-6xl mx-auto">

        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold text-blue-300">⚡ Fast Booking</h2>
          <p className="text-gray-400 mt-2">
            Instant transport matching system
          </p>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold text-blue-300">💰 Fixed Earnings</h2>
          <p className="text-gray-400 mt-2">
            No confusion, clear income system
          </p>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl">
          <h2 className="text-xl font-bold text-blue-300">📍 100+ Cities</h2>
          <p className="text-gray-400 mt-2">
            Growing network across India
          </p>
        </div>

      </section>

      {/* EARNING PREVIEW */}
      <section className="text-center mt-20 px-6">

        <h2 className="text-3xl font-bold text-blue-300">
          Driver Earnings Preview
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-10">

          <div className="bg-blue-500/10 p-6 rounded-xl">
            <h3>🚗 Car</h3>
            <p className="text-green-400 text-2xl">₹600 / 4hrs</p>
          </div>

          <div className="bg-blue-500/10 p-6 rounded-xl">
            <h3>🚛 Heavy</h3>
            <p className="text-green-400 text-2xl">₹900 / 4hrs</p>
          </div>

          <div className="bg-blue-500/10 p-6 rounded-xl">
            <h3>🚚 Mini</h3>
            <p className="text-green-400 text-2xl">₹700 / 4hrs</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <div className="text-center mt-20 pb-20">
        <a
          href="https://wa.me/91XXXXXXXXXX"
          className="bg-blue-600 px-10 py-4 rounded-full font-bold hover:scale-105 transition"
        >
          Join Drivio Now
        </a>
      </div>

    </div>
  );
}