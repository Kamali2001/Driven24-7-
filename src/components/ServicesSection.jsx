export default function ServicesSection() {
  const services = [
    {
      title: "Car Booking Driver",
      desc: "Hire professional drivers for your daily or travel needs.",
    },
    {
      title: "T-Board / Mini Truck",
      desc: "Perfect for small goods transport and local shifting.",
    },
    {
      title: "Heavy Vehicle",
      desc: "Reliable drivers for trucks, buses, and heavy-duty vehicles.",
    },
    {
      title: "Logistics Support",
      desc: "End-to-end logistics and transportation support.",
    },
  ];

  return (
    <div className="py-16 px-10 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}