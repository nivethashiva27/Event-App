// // // import React from "react";
// // // import nytphtoshoot from "../assets/nytphtoshoot.png";

// // // export default function Media() {
// // //   return (
// // //     <main className="bg-white">
// // //       <section
// // //         className="relative h-[600px] md:h-[700px] bg-cover bg-center flex items-center justify-end"
// // //         style={{
// // //           backgroundImage: `url(${nytphtoshoot})`,
// // //         }}
// // //       >
// // //         <div className="absolute inset-0 bg-black/40"></div>
// // //         <div className="relative z-10 text-white text-right px-6 md:px-16">
// // //           <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
// // //             We bring <br />
// // //             <span className="text-white-300">dream weddings</span> <br />
// // //             to life!
// // //           </h1>
// // //         </div>
// // //       </section>
// // //     </main>
// // //   );
// // // }














// // import React from "react";
// // import nytphtoshoot from "../assets/nytphtoshoot.png";
// // import out1 from "../assets/out1.png";
// // import out2 from "../assets/out2.png";
// // import out3 from "../assets/out3.png";
// // import out4 from "../assets/out4.png";
// // import out5 from "../assets/out5.png";
// // import out6 from "../assets/out6.png";
// // import out7 from "../assets/out7.png";
// // import out8 from "../assets/out8.png";
// // import out9 from "../assets/out9.png";

// // export default function Media() {
// //   return (
// //     <main className="bg-white">
// //       {/* ===== HERO SECTION ===== */}
// //       <section
// //         className="relative h-[600px] md:h-[700px] bg-cover bg-center flex items-center justify-end"
// //         style={{
// //           backgroundImage: `url(${nytphtoshoot})`,
// //         }}
// //       >
// //         <div className="absolute inset-0 bg-black/40"></div>
// //         <div className="relative z-10 text-white text-right px-6 md:px-16">
// //           <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
// //             We bring <br />
// //             <span className="text-pink-300">dream weddings</span> <br />
// //             to life!
// //           </h1>
// //         </div>
// //       </section>

// //       {/* ===== LATEST MEDIA IMAGE GRID ===== */}
// //       <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
// //         <div className="flex justify-between items-center mb-8">
// //           <h2 className="text-2xl font-bold text-gray-900">Latest Media</h2>
// //           <a
// //             href="#"
// //             className="text-gray-700 text-sm font-medium hover:text-pink-600 transition"
// //           >
// //             View All (100)
// //           </a>
// //         </div>

// //         {/* Image Grid */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
// //           {[out1, out2, out3, out4, out5, out6, out7, out8, out9].map(
// //             (image, index) => (
// //               <div
// //                 key={index}
// //                 className="overflow-hidden rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
// //               >
// //                 <img
// //                   src={image}
// //                   alt={`Media ${index + 1}`}
// //                   className="w-full h-64 object-cover"
// //                 />
// //               </div>
// //             )
// //           )}
// //         </div>

// //         {/* Pagination Example (Optional) */}
// //         <div className="flex justify-center items-center gap-3 mt-12">
// //           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
// //             «
// //           </button>
// //           <button className="px-3 py-2 border rounded-md bg-gray-200 font-semibold">
// //             1
// //           </button>
// //           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
// //             2
// //           </button>
// //           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
// //             ...
// //           </button>
// //           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
// //             20
// //           </button>
// //           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
// //             »
// //           </button>
// //         </div>
// //       </section>
// //     </main>
// //   );
// // }




// import React from "react";
// import nytphtoshoot from "../assets/nytphtoshoot.png";
// import out1 from "../assets/out1.png";
// import out2 from "../assets/out2.png";
// import out3 from "../assets/out3.png";
// import out4 from "../assets/out4.png";
// import out5 from "../assets/out5.png";
// import out6 from "../assets/out6.png";
// import out7 from "../assets/out7.png";
// import out8 from "../assets/out8.png";
// import out9 from "../assets/out9.png";

// export default function Media() {
//   return (
//     <main className="bg-white">
//       {/* ===== HERO SECTION ===== */}
//       <section
//         className="relative h-[600px] md:h-[700px] bg-cover bg-center flex items-center justify-end"
//         style={{
//           backgroundImage: `url(${nytphtoshoot})`,
//         }}
//       >
//         <div className="absolute inset-0 bg-black/40"></div>
//         <div className="relative z-10 text-white text-right px-6 md:px-16">
//           <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
//             We bring <br />
//             <span className="text-pink-300">dream weddings</span> <br />
//             to life!
//           </h1>
//         </div>
//       </section>

//       {/* ===== LATEST MEDIA IMAGE GRID ===== */}
//       <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
//         <div className="flex justify-between items-center mb-8">
//           <h2 className="text-2xl font-bold text-gray-900">Latest Media</h2>
//           <a
//             href="#"
//             className="text-gray-700 text-sm font-medium hover:text-pink-600 transition"
//           >
//             View All (100)
//           </a>
//         </div>

//         {/* Image Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
//           {[out1, out2, out3, out4, out5, out6, out7, out8, out9].map(
//             (image, index) => (
//               <div
//                 key={index}
//                 className="overflow-hidden rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
//               >
//                 <img
//                   src={image}
//                   alt={`Media ${index + 1}`}
//                   className="w-full h-68 object-cover"
//                 />
//               </div>
//             )
//           )}
//         </div>

//         {/* Pagination Example (Optional) */}
//         <div className="flex justify-center items-center gap-3 mt-12">
//           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
//             «
//           </button>
//           <button className="px-3 py-2 border rounded-md bg-gray-200 font-semibold">
//             1
//           </button>
//           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
//             2
//           </button>
//           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
//             ...
//           </button>
//           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
//             20
//           </button>
//           <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
//             »
//           </button>
//         </div>
//       </section>
//     </main>
//   );
// }


















import React from "react";
import nytphtoshoot from "../assets/nytphtoshoot.png";
import out1 from "../assets/out1.png";
import out2 from "../assets/out2.png";
import out3 from "../assets/out3.png";
import out4 from "../assets/out4.png";
import out5 from "../assets/out5.png";
import out6 from "../assets/out6.png";
import out7 from "../assets/out7.png";
import out8 from "../assets/out8.png";
import out9 from "../assets/out9.png";
import bdaydecor from "../assets/bdaydecor.png";
import logo from "../assets/logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Media() {
  return (
    <main className="bg-white">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative h-[600px] md:h-[700px] bg-cover bg-center flex items-center justify-end"
        style={{
          backgroundImage: `url(${nytphtoshoot})`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-white text-right px-6 md:px-16">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            We bring <br />
            <span className="text-pink-300">dream weddings</span> <br />
            to life!
          </h1>
        </div>
      </section>

      {/* ===== LATEST MEDIA IMAGE GRID ===== */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Latest Media</h2>
          <a
            href="#"
            className="text-gray-700 text-sm font-medium hover:text-pink-600 transition"
          >
            View All (100)
          </a>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[out1, out2, out3, out4, out5, out6, out7, out8, out9].map(
            (image, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-transform duration-300 hover:scale-[1.02]"
              >
                <img
                  src={image}
                  alt={`Media ${index + 1}`}
                  className="w-full h-auto object-contain"
                />
              </div>
            )
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-3 mt-12">
          <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
            «
          </button>
          <button className="px-3 py-2 border rounded-md bg-gray-200 font-semibold">
            1
          </button>
          <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
            2
          </button>
          <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
            ...
          </button>
          <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
            20
          </button>
          <button className="px-3 py-2 border rounded-md hover:bg-gray-200">
            »
          </button>
        </div>
      </section>

      {/* ===== BIRTHDAY DECOR SECTION ===== */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
        <div className="bg-gray-100 border border-gray-300 rounded-sm flex flex-col md:flex-row items-center justify-between p-10 shadow-sm">
          {/* Left Image */}
          <div className="md:w-1/2 w-full mb-8 md:mb-0 flex justify-center">
            <img
              src={bdaydecor}
              alt="Birthday Decor"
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
              queries simply write in to....
            </p>
            <button className="bg-gray-300 text-black text-lg font-semibold px-10 py-3 rounded-md hover:bg-gray-400 transition">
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
