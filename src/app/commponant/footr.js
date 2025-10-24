'use client';

import Image from 'next/image';
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaTiktok,
  FaInstagram,
} from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black w-full text-white py-10 px-6">
      {/* القسم الرئيسي */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* العمود 1: الشعار + رقم الهاتف */}
        <div>
          <Image
            src="/logo.png"
            alt="Matroshka Travel"
            width={150}
            height={50}
            className="mb-6"
          />
          <div className="flex items-center gap-2 mb-4">
            <FaPhone size={18} />
            <span>Need help? Call us</span>
          </div>
          <div className="text-xl font-bold text-orange-400">1-800-222-8888</div>
        </div>

        {/* العمود 2: Company */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Community Blog</a></li>
            <li><a href="#" className="hover:text-white transition">Jobs & Careers</a></li>
            <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition">Our Awards</a></li>
          </ul>
        </div>

        {/* العمود 3: Services */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Services</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-white transition">Tour Guide</a></li>
            <li><a href="#" className="hover:text-white transition">Tour Booking</a></li>
            <li><a href="#" className="hover:text-white transition">Hotel Booking</a></li>
            <li><a href="#" className="hover:text-white transition">Ticket Booking</a></li>
            <li><a href="#" className="hover:text-white transition">Rental Services</a></li>
          </ul>
        </div>

        {/* العمود 4: Support + Newsletter */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Support</h3>
          <ul className="space-y-2 text-gray-300 mb-6">
            <li><a href="#" className="hover:text-white transition">Forum support</a></li>
            <li><a href="#" className="hover:text-white transition">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition">How it works</a></li>
            <li><a href="#" className="hover:text-white transition">Security</a></li>
          </ul>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
            <form className="flex flex-col gap-3">
              <div className="relative">
                <FaEnvelope
                  size={16}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-orange-500 hover:bg-orange-600 rounded-full font-medium transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* خط فاصل */}
      <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-sm text-gray-400">
          © 2025 Matroshka. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-400">Social</span>
          <a href="#" className="text-gray-400 hover:text-white transition"><FaFacebookF size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-white transition"><FaTwitter size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-white transition"><FaTiktok size={20} /></a>
          <a href="#" className="text-gray-400 hover:text-white transition"><FaInstagram size={20} /></a>
        </div>
      </div>
    </footer>
  );
}