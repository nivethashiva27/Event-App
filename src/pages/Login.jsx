import React from "react";
import login1 from "../assets/login1.png";
import logo from "../assets/logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Login() {
  return (
    <main className="bg-white min-h-screen flex flex-col justify-between">
      {/* ===== LOGIN MAIN SECTION ===== */}
      <section className="grid md:grid-cols-2">
        {/* ===== LEFT IMAGE SECTION ===== */}
        <div
          className="relative bg-cover bg-center h-[600px] flex flex-col justify-center items-center"
          style={{ backgroundImage: `url(${login1})` }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="relative text-center px-6">
            <h2 className="text-5xl font-bold text-white leading-snug mb-4">
               <br />  <br /> 
            </h2>
            <p className="text-white text-lg">
      
            </p>
          </div>
        </div>

        {/* ===== RIGHT FORM SECTION ===== */}
        <div className="bg-gray-500/90 flex flex-col justify-center p-10">
          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-white mb-2">Login</h2>
            <p className="text-gray-200 text-sm mb-6">
              Welcome back, we are glad you're feeling beautiful today.
              <br />
              Login to continue
            </p>

            <form className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full p-3 border border-gray-300 rounded focus:outline-none"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full p-3 border border-gray-300 rounded focus:outline-none"
              />

              <div className="flex items-center space-x-2 text-white text-sm mt-2">
                <input type="checkbox" id="remember" className="accent-gray-700" />
                <label htmlFor="remember">Remember me</label>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black py-3 rounded font-semibold hover:bg-gray-200 transition"
              >
                Login
              </button>
            </form>

            <p className="text-center text-sm text-white mt-4">
              Already have an account?{" "}
              <a
                href="/signup"
                className="text-blue-400 font-semibold hover:underline"
              >
                Register
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ===== FOOTER SECTION ===== */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* ===== Logo & Social Media ===== */}
          <div>
            <img
              src={logo}
              alt="One Event Logo"
              className="w-32 mb-4 mx-auto md:mx-0"
            />
            <h4 className="font-semibold text-gray-800 mb-3 text-center md:text-left">
              Social Media
            </h4>
            <div className="flex justify-center md:justify-start gap-4 text-gray-700 text-xl">
              <a href="#" className="hover:text-pink-500">
                <FaFacebookF />
              </a>
              <a href="#" className="hover:text-pink-500">
                <FaTwitter />
              </a>
              <a href="#" className="hover:text-pink-500">
                <FaLinkedinIn />
              </a>
              <a href="#" className="hover:text-pink-500">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* ===== Venues ===== */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Venues</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Chennai</li>
              <li>Mumbai</li>
              <li>Dubai</li>
              <li>Delhi</li>
              <li>Madurai</li>
              <li>KanniyaKumari</li>
            </ul>
          </div>

          {/* ===== Suppliers ===== */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Suppliers</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>Photographers</li>
              <li>Decorators</li>
              <li>Venues Planner</li>
              <li>Choreographers</li>
              <li>Designers</li>
              <li>Makeup Artists</li>
            </ul>
          </div>

          {/* ===== Quick Links ===== */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>About Us</li>
              <li>Careers</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          {/* ===== Newsletter ===== */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Newsletter</h3>
            <p className="text-gray-600 text-sm mb-4">
              Subscribe To Get Latest Media Updates
            </p>
            <button className="px-5 py-2 border rounded-lg hover:bg-pink-600 hover:text-white transition">
              Live Chat
            </button>
          </div>
        </div>

        {/* ===== Bottom Section ===== */}
        <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">
          <p>
            Made with love by{" "}
            <a href="#" className="text-pink-600 hover:underline">
              thecreation.design
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
