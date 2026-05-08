import { Hospital, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="main-footer" className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <div className="bg-medical-600 p-2 rounded-lg">
                <Hospital className="h-6 w-6" />
              </div>
              <span className="font-display font-bold text-xl">VitalCare</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Providing world-class healthcare with a personal touch. Our dedicated team of professionals 
              is here to ensure you receive the best possible medical care in a healing environment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/departments" className="hover:text-medical-400 transition-colors">Specialized Departments</Link></li>
              <li><Link to="/doctors" className="hover:text-medical-400 transition-colors">Our Doctors</Link></li>
              <li><Link to="/booking" className="hover:text-medical-400 transition-colors">Book an Appointment</Link></li>
              <li><Link to="/dashboard" className="hover:text-medical-400 transition-colors">Patient Portal</Link></li>
              <li><Link to="/about" className="hover:text-medical-400 transition-colors">About VitalCare</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-6">Departments</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-medical-400 transition-colors">Cardiology</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Neurology</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Pediatrics</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Oncology</a></li>
              <li><a href="#" className="hover:text-medical-400 transition-colors">Orthopedics</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-medical-500 shrink-0" />
                <span>123 Medical Plaza, Wellness District, Green City, GC 54321</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-medical-500 shrink-0" />
                <span>+1 (555) 001-HEALTH</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-medical-500 shrink-0" />
                <span>care@vitalcare.hospital</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© 2026 VitalCare Hospital. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
