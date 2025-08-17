import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa";

export const Contact = () => {
  const sideImage =
    "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=800&q=80";

  return (
    <section className="px-6 py-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Section */}
        <div className="space-y-8">
          {/* Map */}
          <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31251.3458297357!2d78.94997984477499!3d11.735558512549073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bab66e5dfc2508d%3A0xb773491d8d92cdff!2sKallakurichi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1755363275254!5m2!1sen!2sin"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

          {/* Enquiry + Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Enquiry Form */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Enquiry Form</h2>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Enter your email id"
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                />
                <textarea
                  placeholder="Enter your message..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pink-400 to-red-400 text-white placeholder-white focus:outline-none"
                ></textarea>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition"
                >
                  Submit
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-pink-500" />
                  Anna Nagar, Tirupur
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-pink-500" />
                  Dhruvam, Kallakurichi
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-pink-500" />
                  Porur, Chennai
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-pink-500" />
                  Avadi, Chennai
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="w-5 h-5 text-pink-500" />
                  +01234567890, +09876543210
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-5 h-5 text-pink-500" />
                  mailinfo00@rotal.com <br />
                  support24@rotal.com
                </li>
              </ul>

              {/* Social Icons */}
              <div className="flex gap-4 mt-6">
                <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-pink-500 transition">
                  <FaInstagram />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-blue-600 transition">
                  <FaFacebookF />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-red-600 transition">
                  <FaYoutube />
                </a>
                <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-blue-500 transition">
                  <FaLinkedinIn />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="hidden lg:block">
          <img
            src={sideImage}
            alt="Contact side"
            className="w-full h-full object-cover rounded-3xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};
