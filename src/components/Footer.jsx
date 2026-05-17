export default function Footer() {
    return (
      <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 px-6">
  
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
  
          {/* Logo / About */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Drivio
            </h2>
            <p className="text-sm">
              Smart driver transport booking platform for cars, mini trucks, and heavy vehicles.
              Fast, safe, and reliable delivery service.
            </p>
          </div>
  
          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Car Booking Driver</li>
              <li>T-Board / Mini Truck</li>
              <li>Heavy Vehicle</li>
              <li>Logistics Support</li>
            </ul>
          </div>
  
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="cursor-pointer hover:text-white">Home</li>
              <li className="cursor-pointer hover:text-white">Sender</li>
              <li className="cursor-pointer hover:text-white">Receiver</li>
              <li className="cursor-pointer hover:text-white">Contact</li>
            </ul>
          </div>
  
          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact
            </h3>
            <p className="text-sm mb-2">📍 Tamil Nadu, India</p>
            <p className="text-sm mb-2">📞 +91 98765 43210</p>
            <p className="text-sm">✉️ support@drivio.com</p>
          </div>
  
        </div>
  
        {/* Bottom */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Drivio. All rights reserved.
        </div>
  
      </footer>
    );
  } 