import React from "react";
import twohands from "../assets/twohands.png";
import happymarry from "../assets/happymarry.png";
import logo from "../assets/logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Contact() {
  return (
    <main className="bg-white">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative h-[600px] bg-cover bg-center flex flex-col justify-center items-center text-white"
        style={{
          backgroundImage: `url(${twohands})`,
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            We bring <br /> dream weddings <br /> to life!
          </h1>
        </div>
      </section>

      {/* ===== CONTACT FORM & INFO SECTION ===== */}
      <section className="max-w-7xl mx-auto px-8 md:px-12 py-20 grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12 items-start">
        {/* ===== Left Contact Form ===== */}
        <div className="text-left flex flex-col justify-between h-full">
          <div>
            <h2 className="text-3xl font-bold mb-10">Say Hello!</h2>

            <form className="space-y-7">
              <div>
                <label className="block font-semibold text-gray-800 mb-2 text-lg">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Name"
                  className="w-full border border-gray-300 rounded-md p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-800 mb-2 text-lg">
                  Contact Number
                </label>
                <input
                  type="text"
                  placeholder="Contact Number"
                  className="w-full border border-gray-300 rounded-md p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-800 mb-2 text-lg">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 rounded-md p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-800 mb-2 text-lg">
                  Message
                </label>
                <textarea
                  placeholder="Enter Your Message"
                  rows="5"
                  className="w-full border border-gray-300 rounded-md p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400"
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-gray-400 text-white text-lg font-semibold py-3 rounded-md hover:bg-gray-500 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ===== Right Info Section ===== */}
        <div className="flex flex-col justify-between h-full text-left">
          <div className="space-y-10">
            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">Vendors</h3>
              <p className="text-gray-800 text-lg font-medium leading-relaxed">
                If you are a registered vendor or a business looking to promote
                your brand on our portal, please send in your queries at{" "}
                <a
                  href="mailto:vendors@comany.com"
                  className="text-blue-700 font-semibold underline hover:text-pink-600"
                >
                  vendors@comany.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                Marketing Collaborations
              </h3>
              <p className="text-gray-800 text-lg font-medium leading-relaxed">
                For brand collaborations – sponsored content, social media
                activations etc., please write into{" "}
                <a
                  href="mailto:partnerships@comany.com"
                  className="text-blue-700 font-semibold underline hover:text-pink-600"
                >
                  partnerships@comany.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                Wedding Submissions
              </h3>
              <p className="text-gray-800 text-lg font-medium leading-relaxed">
                &lt;Company Name&gt; features weddings across cultures, styles,
                and budgets. To submit your wedding, kindly email us 15–20
                photos at{" "}
                <a
                  href="mailto:submissions@comany.com"
                  className="text-blue-700 font-semibold underline hover:text-pink-600"
                >
                  submissions@comany.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">Careers</h3>
              <p className="text-gray-800 text-lg font-medium leading-relaxed">
                We are a team of passionate young minds looking to reinvent the
                wedding space. Please check our careers page for openings and
                email us at{" "}
                <a
                  href="mailto:hr@comany.com"
                  className="text-blue-700 font-semibold underline hover:text-pink-600"
                >
                  hr@comany.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900">
                Customers
              </h3>
              <p className="text-gray-800 text-lg font-medium leading-relaxed">
                We love to hear from our precious users. For any feedback or
                queries, simply write in to{" "}
                <a
                  href="mailto:info@comany.com"
                  className="text-blue-700 font-semibold underline hover:text-pink-600"
                >
                  info@comany.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DREAM SECTION ===== */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
        <div className="bg-gray-100 border border-gray-300 rounded-md flex flex-col md:flex-row items-center justify-between p-10 shadow-sm">
          <div className="md:w-1/2 w-full mb-8 md:mb-0 flex justify-center">
            <img
              src={happymarry}
              alt="Happy Couple"
              className="w-[85%] rounded-md object-cover shadow-sm"
            />
          </div>

          <div className="md:w-1/2 w-full text-left md:pl-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Dreams, Our Dreams...
            </h2>
            <p className="text-gray-800 text-lg leading-relaxed mb-8">
              We love to hear from our precious users. For any feedback or
              queries simply write in to
            </p>
            <button className="bg-gray-400 text-white text-lg font-semibold px-8 py-3 rounded-md hover:bg-gray-500 transition">
              View More
            </button>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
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

        {/* Bottom Section */}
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
