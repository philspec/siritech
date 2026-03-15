import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SIRI%20TECH%20LOGO-1aqqjUTiz8EibDGiLBJz7LvpETXa8w.jpeg"
              alt="SIRI TECH"
              className="h-16 w-auto mb-4 bg-white p-2 rounded"
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing diverse solutions in Telecom Cellular Services and Electronic Security Services across PAN India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">Telecommunication Services</li>
              <li className="text-gray-400 text-sm">Electronic Security Solutions</li>
              <li className="text-gray-400 text-sm">CCTV Surveillance Systems</li>
              <li className="text-gray-400 text-sm">Access Control Systems</li>
              <li className="text-gray-400 text-sm">Fire Alarm Systems</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  H. No: 30-265/21/31/G7, Sai Kalyan Apartment, RKH Colony, ECIL Post, Hyderabad - 500062
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <a href="tel:+919247764856" className="text-gray-400 hover:text-white transition-colors text-sm">
                  +91 9247764856
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <span className="text-gray-400 text-sm">info@siritech.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} SIRI TECH. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
