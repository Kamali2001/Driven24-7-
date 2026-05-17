import { useState } from "react";

export default function Sender() {
  const [activeIndex, setActiveIndex] = useState(null);

  const vehicles = [
    {
      name: "Car",
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a",
      price: "₹500/day",
      rating: "4.5",
      drivers: 12,
      details: "Comfortable car for city travel. 4 seats, AC, Petrol."
    },
    {
      name: "T-Board",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7",
      price: "₹700/day",
      rating: "4.2",
      drivers: 8,
      details: "Light transport vehicle for small goods delivery."
    },
    {
      name: "Heavy Vehicle",
      image: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e",
      price: "₹1200/day",
      rating: "4.7",
      drivers: 5,
      details: "Suitable for heavy load transport & industrial goods."
    }
  ];

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-gray-50">

      {/* 🔝 HERO SECTION */}
      <div className="relative h-[40vh] flex items-center justify-center text-white">

        <img
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7"
          className="absolute w-full h-full object-cover"
          alt="transport"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold">
            Choose Your Vehicle
          </h1>
          <p className="mt-2 text-gray-200">
            Car • T-Board • Heavy Transport Drivers Available
          </p>
        </div>
      </div>

      {/* 🚛 VEHICLE CARDS */}
      <div className="max-w-6xl mx-auto py-12 px-4 grid md:grid-cols-3 gap-6">

        {vehicles.map((v, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >

            {/* IMAGE */}
            <img
              src={v.image}
              alt={v.name}
              className="w-full h-44 object-cover"
            />

            {/* BASIC INFO */}
            <div className="p-5 text-center">

              <h2 className="text-xl font-bold">{v.name}</h2>

              <p className="text-sm text-gray-500 mt-1">
                {v.price} • ⭐ {v.rating}
              </p>

              <button
                onClick={() => handleToggle(i)}
                className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                Check Availability
              </button>

              {/* EXPAND SECTION */}
              {activeIndex === i && (
                <div className="mt-5 border-t pt-4 text-left">

                  <p className="text-sm text-gray-600">
                    {v.details}
                  </p>

                  {/* DRIVER STATUS (IMPORTANT PART) */}
                  <div className="mt-3 bg-green-50 p-3 rounded-lg">
                    <p className="text-blue-700 font-semibold">
                      🚗 Available Drivers: {v.drivers}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Drivers are currently active in your area
                    </p>
                  </div>

                  <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                    Book Now
                  </button>

                </div>
              )}

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}