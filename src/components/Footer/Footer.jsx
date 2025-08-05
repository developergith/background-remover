import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 sm:px-10 lg:px-28 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Company Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">About Us</h3>
          <p className="text-sm">
            We provide AI-based tools to make background removal effortless and accurate. 
            Trusted by professionals worldwide.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to={"/"} className="hover:text-white transition">Home</Link></li>
            <li><a href="#" className="hover:text-white transition">Features</a></li>
            <li><Link to={"/pricing"} className="hover:text-white transition">Pricing</Link></li>
            <li><Link to={"/trynow"} className="hover:text-white transition">Try Now</Link></li>
            <li><Link to={"/contact"} className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-indigo-400" />
              +91  9713096126
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-indigo-400" />
              support@removebg.ai
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-indigo-400" />
              C- Ashoka Garden , Bhopal
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="text-indigo-400 hover:text-white transition">
              <Facebook />
            </a>
            <a href="#" className="text-indigo-400 hover:text-white transition">
              <Twitter />
            </a>
            <a href="#" className="text-indigo-400 hover:text-white transition">
              <Instagram />
            </a>
            <a href="#" className="text-indigo-400 hover:text-white transition">
              <Linkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-sm text-gray-500 mt-12 border-t border-gray-800 pt-6">
        &copy; {new Date().getFullYear()} RemoveBG.ai — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
