import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkStyle = (path) =>
    `relative px-3 py-2 rounded-md transition-all duration-300 ${
      location.pathname === path
        ? "text-blue-400 bg-blue-500/10"
        : "text-gray-300 hover:text-blue-300 hover:bg-blue-500/10"
    }`;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B1220]/80 border-b border-blue-500/10">
      
      <div className="flex justify-between items-center px-6 py-4">

        {/* BRAND */}
        <h1 className="text-2xl font-extrabold tracking-wide">
          <span className="text-blue-400">Drivio</span>
          <span className="text-gray-300 font-light"> 24/7</span>
        </h1>

        {/* LINKS */}
        <div className="flex items-center gap-2 text-sm">

          <Link to="/" className={linkStyle("/")}>Home</Link>
          <Link to="/about" className={linkStyle("/about")}>About</Link>
          <Link to="/sender" className={linkStyle("/sender")}>Book Ride</Link>
          <Link to="/receiver" className={linkStyle("/receiver")}>Dashboard</Link>
          <Link to="/contact" className={linkStyle("/contact")}>Contact</Link>

          {/* AUTH BUTTONS */}
          <div className="flex items-center gap-2 ml-4">

            <Link
              to="/login"
              className="px-4 py-2 rounded-md border border-blue-500/30 text-blue-300 hover:bg-blue-500/10 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600 transition shadow-md shadow-blue-500/20"
            >
              Register
            </Link>

          </div>

        </div>
      </div>
    </nav>
  );
}