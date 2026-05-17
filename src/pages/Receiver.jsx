export default function Receiver() {
  const data = [
    { name: "Car", desc: "Small city delivery", status: "New" },
    { name: "T-Board", desc: "Medium goods transport", status: "Available" },
    { name: "Heavy Vehicle", desc: "Large industrial goods", status: "Urgent" },
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen">

      {/* 🔝 HERO SECTION */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-10 px-6 text-center">
        <h1 className="text-3xl font-bold">
          Driver Dashboard
        </h1>
        <p className="text-gray-200 mt-2">
          Accept transport requests & earn money
        </p>
      </div>

      {/* 📦 REQUEST LIST */}
      <div className="max-w-5xl mx-auto p-6 space-y-5">

        {data.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-5 flex flex-col md:flex-row justify-between items-start md:items-center hover:shadow-xl transition"
          >

            {/* LEFT SIDE */}
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold">{item.name}</h2>

                {/* STATUS BADGE */}
                <span
                  className={`text-xs px-3 py-1 rounded-full font-semibold
                    ${item.status === "New" ? "bg-blue-100 text-blue-600" : ""}
                    ${item.status === "Available" ? "bg-green-100 text-green-600" : ""}
                    ${item.status === "Urgent" ? "bg-red-100 text-red-600" : ""}
                  `}
                >
                  {item.status}
                </span>
              </div>

              <p className="text-gray-500 mt-1">{item.desc}</p>

              <p className="text-sm text-gray-400 mt-2">
                Pickup needed immediately
              </p>
            </div>

            {/* RIGHT SIDE BUTTON */}
            <button className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Accept Request
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}