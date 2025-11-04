import React from "react";
import euromar from "../assets/euromar.png";
import swingDecoration from "../assets/swing decoration.png";
import projectimage from "../assets/projectimage.png";
import girlphotoshoot from "../assets/girlphotoshoot.png";
import girlgarland from "../assets/girlgarland.png";
import logo from "../assets/logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function About() {
  return (
    <main className="bg-white">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative h-[600px] md:h-[700px] bg-cover bg-center flex items-center justify-end"
        style={{
          backgroundImage: `url(${euromar})`,
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-2xl text-white text-right px-6 md:px-16">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            We bring <br />
            <span className="block">dream weddings</span>
            <span className="block">to life!</span>
          </h1>
        </div>
      </section>

      {/* ===== ABOUT US SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Text */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About Us</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={swingDecoration}
            alt="Wedding Swing Decoration"
            className="w-full max-w-lg rounded-md shadow-md object-cover"
          />
        </div>
      </section>

      {/* ===== STATISTICS SECTION ===== */}
      <section className="bg-gray-100 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-3xl font-extrabold text-gray-900">10,000</h3>
            <p className="text-gray-700 mt-2">Wedding Vendors</p>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-gray-900">20,000</h3>
            <p className="text-gray-700 mt-2">Annual Weddings</p>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-gray-900">1,000</h3>
            <p className="text-gray-700 mt-2">Wedding Venues</p>
          </div>
          <div>
            <h3 className="text-3xl font-extrabold text-gray-900">1.5 M</h3>
            <p className="text-gray-700 mt-2">Monthly Followers</p>
          </div>
        </div>
      </section>

      {/* ===== WHAT WE OFFER SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src={projectimage}
            alt="Planning and Offer"
            className="w-full max-w-lg rounded-md shadow-md object-cover"
          />
        </div>

        {/* Right Text */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What We Offer?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident.
          </p>
        </div>
      </section>

      {/* ===== WHO WE ARE SECTION ===== */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Text */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src={girlphotoshoot}
            alt="Photographer with Couple"
            className="w-full max-w-lg rounded-md shadow-md object-cover"
          />
        </div>
      </section>

      {/* ===== YOUR DREAMS SECTION ===== */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
        <div className="bg-gray-100 border border-gray-300 rounded-sm flex flex-col md:flex-row items-center justify-between p-10 shadow-sm">
          {/* Left Image */}
          <div className="md:w-1/2 w-full mb-8 md:mb-0 flex justify-center">
            <img
              src={girlgarland}
              alt="Wedding Garland Ceremony"
              className="w-[90%] md:w-[85%] rounded-sm object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="md:w-1/2 w-full text-left md:pl-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Dreams, Our Dreams...
            </h2>
            <p className="text-gray-800 text-lg leading-relaxed mb-6">
              We love to hear from our precious users. For any feedback or
              queries simply write in to...
            </p>
            <button className="bg-gray-400 text-white text-lg font-semibold px-8 py-3 rounded-md hover:bg-gray-500 transition">
              View
            </button>
          </div>
        </div>
      </section>

      {/* ===== FOOTER SECTION ===== */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Logo & Social Media */}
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

          {/* Venues */}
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

          {/* Suppliers */}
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

          {/* Quick Links */}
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

          {/* Newsletter */}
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

        {/* Bottom Line */}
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
