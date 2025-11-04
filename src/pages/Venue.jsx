// // import React, { useState } from "react";
// // import promisehand from "../assets/promisehand.png"; // ✅ import your image

// // export default function Venue() {
// //   const [category, setCategory] = useState("");
// //   const [location, setLocation] = useState("");
// //   const [guests, setGuests] = useState("");
// //   const [venueType, setVenueType] = useState("");
// //   const [space, setSpace] = useState("");
// //   const [rating, setRating] = useState("");

// //   return (
// //     <main className="bg-white">
// //       {/* ===== HERO SECTION ===== */}
// //       <section
// //         className="relative h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
// //         style={{
// //           backgroundImage: `url(${promisehand})`, // ✅ background image updated here
// //         }}
// //       >
// //         <div className="absolute inset-0 bg-black/40"></div>
// //         <h1 className="relative text-5xl font-bold text-center">
// //           Our Wedding Venues
// //         </h1>

// //         {/* ===== TOP FILTERS ===== */}
// //         <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-4">
// //           <select
// //             className="p-3 rounded-md bg-white text-gray-700 w-64 shadow focus:outline-none"
// //             value={category}
// //             onChange={(e) => setCategory(e.target.value)}
// //           >
// //             <option>Select Category</option>
// //             <option>Decorators</option>
// //             <option>Venue Planners</option>
// //             <option>Choreographers</option>
// //             <option>Makeup Artist</option>
// //             <option>Bar Services</option>
// //             <option>Designers</option>
// //             <option>Celebrant</option>
// //             <option>Honeymoon</option>
// //             <option>Photographer</option>
// //             <option>Videographer</option>
// //           </select>

// //           <select
// //             className="p-3 rounded-md bg-white text-gray-700 w-64 shadow focus:outline-none"
// //             value={location}
// //             onChange={(e) => setLocation(e.target.value)}
// //           >
// //             <option>Select Location</option>
// //             <option>Chennai</option>
// //             <option>Mumbai</option>
// //             <option>Madurai</option>
// //             <option>Delhi</option>
// //             <option>Dubai</option>
// //             <option>KanniyaKumari</option>
// //             <option>Tirunelveli</option>
// //             <option>Bangalore</option>
// //             <option>Tiruvananthapuram</option>
// //             <option>Kochi</option>
// //           </select>

// //           <button className="p-3 px-6 bg-gray-300 rounded-md text-gray-900 font-semibold hover:bg-gray-400 transition">
// //             Search
// //           </button>
// //         </div>
// //       </section>

// //       {/* ===== LOWER FILTERS ===== */}
// //       <section className="flex flex-wrap justify-center gap-4 py-6 bg-white">
// //         <select
// //           className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
// //           value={guests}
// //           onChange={(e) => setGuests(e.target.value)}
// //         >
// //           <option>No. of Guests</option>
// //           <option>100 and Above</option>
// //           <option>500 and Above</option>
// //           <option>1000 and Above</option>
// //           <option>1500 and Above</option>
// //         </select>

// //         <select
// //           className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
// //           value={venueType}
// //           onChange={(e) => setVenueType(e.target.value)}
// //         >
// //           <option>Venue Type</option>
// //           <option>House of Worship</option>
// //           <option>Parks</option>
// //           <option>Farmhouses</option>
// //           <option>Hotels</option>
// //           <option>Country Club</option>
// //           <option>Clubs</option>
// //           <option>Barns</option>
// //           <option>Restaurants</option>
// //         </select>

// //         <select
// //           className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
// //           value={space}
// //           onChange={(e) => setSpace(e.target.value)}
// //         >
// //           <option>Space Preference</option>
// //           <option>Indoor</option>
// //           <option>Outdoor</option>
// //           <option>Lawn</option>
// //         </select>

// //         <select
// //           className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
// //           value={rating}
// //           onChange={(e) => setRating(e.target.value)}
// //         >
// //           <option>Rating</option>
// //           <option>5★ Rating</option>
// //           <option>4★ Rating</option>
// //           <option>3★ Rating</option>
// //           <option>2★ Rating</option>
// //           <option>1★ Rating</option>
// //         </select>

// //         <button className="p-3 px-6 bg-gray-300 rounded-md text-gray-900 font-semibold hover:bg-gray-400 transition">
// //           Search
// //         </button>
// //       </section>
// //     </main>
// //   );
// // }




// import React, { useState } from "react";
// import promisehand from "../assets/promisehand.png";

// // ===== Venue Images =====
// import colorful from "../assets/colorful.png";
// import whitegolden from "../assets/whitegolden.png";
// import candylight from "../assets/candylight.png";
// import whitech from "../assets/whitech.png";
// import moreglass from "../assets/moreglass.png";
// import treecandle from "../assets/treecandle.png";
// import dessertglass from "../assets/dessertglass.png";
// import garden from "../assets/garden.png";
// import balllight from "../assets/balllight.png";
// import topglass from "../assets/topglass.png";
// import wedding from "../assets/wedding.png";
// import flowerdecor from "../assets/flowerdecor.png";
// // import makeup1 from "../assets/makeup1.png";
// import logo from "../assets/logo.png";
// export default function Venue() {
//   const [category, setCategory] = useState("");
//   const [location, setLocation] = useState("");
//   const [guests, setGuests] = useState("");
//   const [venueType, setVenueType] = useState("");
//   const [space, setSpace] = useState("");
//   const [rating, setRating] = useState("");

//   const venues = [
//     { name: "ASD Venue, Chennai", img: colorful },
//     { name: "CVY Venue, Chennai", img: whitegolden },
//     { name: "KLM Venue, Chennai", img: candylight },
//     { name: "EC Resort, Kanniyakumari", img: whitech },
//     { name: "FGT Resort, Madurai", img: moreglass },
//     { name: "LO Resort, Madurai", img: treecandle },
//     { name: "MSD Venue, Chennai", img: dessertglass },
//     { name: "KRR Venue, Chennai", img: garden },
//     { name: "JLK Resort, Delhi", img: balllight },
//     { name: "PGR Resort, Dubai", img: topglass },
//     { name: "HRT Resort, Bangalore", img: wedding },
//     { name: "DSR Resort, Kochi", img: flowerdecor },
//   ];

//   return (
//     <main className="bg-white">
//       {/* ===== HERO SECTION ===== */}
//       <section
//         className="relative h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
//         style={{
//           backgroundImage: `url(${promisehand})`,
//         }}
//       >
//         <div className="absolute inset-0 bg-black/40"></div>
//         <h1 className="relative text-5xl font-bold text-center">
//           Our Wedding Venues
//         </h1>

//         {/* ===== TOP FILTERS ===== */}
//         <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-4">
//           <select
//             className="p-3 rounded-md bg-white text-gray-700 w-64 shadow focus:outline-none"
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//           >
//             <option>Select Category</option>
//             <option>Decorators</option>
//             <option>Venue Planners</option>
//             <option>Choreographers</option>
//             <option>Makeup Artist</option>
//             <option>Bar Services</option>
//             <option>Designers</option>
//             <option>Celebrant</option>
//             <option>Honeymoon</option>
//             <option>Photographer</option>
//             <option>Videographer</option>
//           </select>

//           <select
//             className="p-3 rounded-md bg-white text-gray-700 w-64 shadow focus:outline-none"
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//           >
//             <option>Select Location</option>
//             <option>Chennai</option>
//             <option>Mumbai</option>
//             <option>Madurai</option>
//             <option>Delhi</option>
//             <option>Dubai</option>
//             <option>Kanniyakumari</option>
//             <option>Tirunelveli</option>
//             <option>Bangalore</option>
//             <option>Tiruvananthapuram</option>
//             <option>Kochi</option>
//           </select>

//           <button className="p-3 px-6 bg-gray-300 rounded-md text-gray-900 font-semibold hover:bg-gray-400 transition">
//             Search
//           </button>
//         </div>
//       </section>

//       {/* ===== LOWER FILTERS ===== */}
//       <section className="flex flex-wrap justify-center gap-4 py-6 bg-white">
//         <select
//           className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
//           value={guests}
//           onChange={(e) => setGuests(e.target.value)}
//         >
//           <option>No. of Guests</option>
//           <option>100 and Above</option>
//           <option>500 and Above</option>
//           <option>1000 and Above</option>
//           <option>1500 and Above</option>
//         </select>

//         <select
//           className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
//           value={venueType}
//           onChange={(e) => setVenueType(e.target.value)}
//         >
//           <option>Venue Type</option>
//           <option>House of Worship</option>
//           <option>Parks</option>
//           <option>Farmhouses</option>
//           <option>Hotels</option>
//           <option>Country Club</option>
//           <option>Clubs</option>
//           <option>Barns</option>
//           <option>Restaurants</option>
//         </select>

//         <select
//           className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
//           value={space}
//           onChange={(e) => setSpace(e.target.value)}
//         >
//           <option>Space Preference</option>
//           <option>Indoor</option>
//           <option>Outdoor</option>
//           <option>Lawn</option>
//         </select>

//         <select
//           className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
//           value={rating}
//           onChange={(e) => setRating(e.target.value)}
//         >
//           <option>Rating</option>
//           <option>5★ Rating</option>
//           <option>4★ Rating</option>
//           <option>3★ Rating</option>
//           <option>2★ Rating</option>
//           <option>1★ Rating</option>
//         </select>

//         <button className="p-3 px-6 bg-gray-300 rounded-md text-gray-900 font-semibold hover:bg-gray-400 transition">
//           Search
//         </button>
//       </section>

//       {/* ===== VENUE GRID SECTION ===== */}
//       <section className="max-w-6xl mx-auto px-6 py-10">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-semibold">Wedding Venues</h2>
//           <a href="#" className="text-gray-600 hover:underline">
//             View All (22)
//           </a>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {venues.map((venue, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
//             >
//               <div className="relative">
//                 <img
//                   src={venue.img}
//                   alt={venue.name}
//                   className="w-full h-60 object-cover"
//                 />
//                 <span className="absolute bottom-2 right-3 text-white font-semibold text-sm bg-black/40 px-2 py-1 rounded">
//                   Explore
//                 </span>
//               </div>
//               <div className="p-4">
//                 <h3 className="font-semibold text-lg text-gray-900">
//                   {venue.name}
//                 </h3>
//                 <p className="text-black mt-1">
//                    ★★★★☆ <span className="text-gray-600 text-sm">(22)</span>
//                 </p>
//                 <p className="text-gray-700 text-sm mt-1">Upto 500 Guests</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//       {/* ===== FEEDBACK SECTION ===== */}
// <section className="max-w-6xl mx-auto px-6 py-10 bg-gray-50 border border-gray-300 mt-10">
//   <div className="grid md:grid-cols-2 items-center gap-6">
//     {/* Left Image */}
//     <div className="flex justify-center">
//       <img
//         src={require("../assets/makeup1.png")}
//         alt="Makeup"
//         className="w-[300px] h-[300px] object-cover"
//       />
//     </div>

//     {/* Right Content */}
//     <div className="text-center md:text-left">
//       <h2 className="text-2xl font-bold text-gray-900 mb-3">
//         Yours Dreams, Our Dreams...
//       </h2>
//       <p className="text-gray-700 mb-6 leading-relaxed">
//         We love to hear from our precious users. For any feedback or queries
//         simply write in to
//       </p>
//       <button className="bg-gray-300 text-black font-semibold px-8 py-2 rounded hover:bg-gray-400 transition">
//         View
//       </button>
//     </div>
//   </div>
// </section>
 
//        {/* ================= FOOTER ================= */}
//        <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6 md:px-10">
//        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
         
//          {/* ===== Logo & Social Media ===== */}
//          <div>
//            <img
//              src={logo}
//              alt="One Event Logo"
//              className="w-32 mb-4 mx-auto md:mx-0"
//            />
//            <h4 className="font-semibold text-gray-800 mb-3 text-center md:text-left">
//              Social Media
//            </h4>
//            <div className="flex justify-center md:justify-start gap-4 text-gray-700 text-xl">
//              <a href="#" className="hover:text-pink-500">
//                <FaFacebookF />
//              </a>
//              <a href="#" className="hover:text-pink-500">
//                <FaTwitter />
//              </a>
//              <a href="#" className="hover:text-pink-500">
//                <FaLinkedinIn />
//              </a>
//              <a href="#" className="hover:text-pink-500">
//                <FaInstagram />
//              </a>
//            </div>
//          </div>
//            {/* Venues */}
//            <div>
//              <h3 className="font-bold text-gray-800 mb-4">Venues</h3>
//              <ul className="space-y-2 text-gray-600 text-sm">
//                <li>Chennai</li>
//                <li>Mumbai</li>
//                <li>Dubai</li>
//                <li>Delhi</li>
//                <li>Madurai</li>
//                <li>KanniyaKumari</li>
//              </ul>
//            </div>
 
//            {/* Suppliers */}
//            <div>
//              <h3 className="font-bold text-gray-800 mb-4">Suppliers</h3>
//              <ul className="space-y-2 text-gray-600 text-sm">
//                <li>Photographers</li>
//                <li>Decorators</li>
//                <li>Venues Planner</li>
//                <li>Choreographers</li>
//                <li>Designers</li>
//                <li>Makeup Artists</li>
//              </ul>
//            </div>
 
//            {/* Quick Links */}
//            <div>
//              <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
//              <ul className="space-y-2 text-gray-600 text-sm">
//                <li>About Us</li>
//                <li>Careers</li>
//                <li>Contact Us</li>
//                <li>Privacy Policy</li>
//                <li>Terms & Conditions</li>
//              </ul>
//            </div>
 
//            {/* Newsletter */}
//            <div>
//              <h3 className="font-bold text-gray-800 mb-4">Newsletter</h3>
//              <p className="text-gray-600 text-sm mb-4">
//                Subscribe To Get Latest Media Updates
//              </p>
//              <button className="px-5 py-2 border rounded-lg hover:bg-pink-600 hover:text-white transition">
//                Live Chat
//              </button>
//            </div>
//          </div>
 
//          {/* Bottom Section */}
//          <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">
//            <p>
//              Made with love by{" "}
//              <a href="#" className="text-pink-600 hover:underline">
//                thecreation.design
//              </a>
//            </p>
//          </div>
//        </footer>
//     </main>
//   );
// }






























import React, { useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

import promisehand from "../assets/promisehand.png";
import colorful from "../assets/colorful.png";
import whitegolden from "../assets/whitegolden.png";
import candylight from "../assets/candylight.png";
import whitech from "../assets/whitech.png";
import moreglass from "../assets/moreglass.png";
import treecandle from "../assets/treecandle.png";
import dessertglass from "../assets/dessertglass.png";
import garden from "../assets/garden.png";
import balllight from "../assets/balllight.png";
import topglass from "../assets/topglass.png";
import wedding from "../assets/wedding.png";
import flowerdecor from "../assets/flowerdecor.png";
import makeup1 from "../assets/makeup1.png";
import logo from "../assets/logo.png";

export default function Venue() {
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState("");
  const [venueType, setVenueType] = useState("");
  const [space, setSpace] = useState("");
  const [rating, setRating] = useState("");

  const venues = [
    { name: "ASD Venue, Chennai", img: colorful },
    { name: "CVY Venue, Chennai", img: whitegolden },
    { name: "KLM Venue, Chennai", img: candylight },
    { name: "EC Resort, Kanniyakumari", img: whitech },
    { name: "FGT Resort, Madurai", img: moreglass },
    { name: "LO Resort, Madurai", img: treecandle },
    { name: "MSD Venue, Chennai", img: dessertglass },
    { name: "KRR Venue, Chennai", img: garden },
    { name: "JLK Resort, Delhi", img: balllight },
    { name: "PGR Resort, Dubai", img: topglass },
    { name: "HRT Resort, Bangalore", img: wedding },
    { name: "DSR Resort, Kochi", img: flowerdecor },
  ];

  return (
    <main className="bg-white">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
        style={{ backgroundImage: `url(${promisehand})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative text-5xl font-bold text-center">
          Our Wedding Venues
        </h1>

        {/* ===== TOP FILTERS ===== */}
        <div className="relative z-10 mt-10 flex flex-wrap justify-center gap-4">
          <select
            className="p-3 rounded-md bg-white text-gray-700 w-64 shadow focus:outline-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Select Category</option>
            <option>Decorators</option>
            <option>Venue Planners</option>
            <option>Choreographers</option>
            <option>Makeup Artist</option>
            <option>Bar Services</option>
            <option>Designers</option>
            <option>Celebrant</option>
            <option>Honeymoon</option>
            <option>Photographer</option>
            <option>Videographer</option>
          </select>

          <select
            className="p-3 rounded-md bg-white text-gray-700 w-64 shadow focus:outline-none"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option>Select Location</option>
            <option>Chennai</option>
            <option>Mumbai</option>
            <option>Madurai</option>
            <option>Delhi</option>
            <option>Dubai</option>
            <option>Kanniyakumari</option>
            <option>Tirunelveli</option>
            <option>Bangalore</option>
            <option>Tiruvananthapuram</option>
            <option>Kochi</option>
          </select>

          <button className="p-3 px-6 bg-gray-300 rounded-md text-gray-900 font-semibold hover:bg-gray-400 transition">
            Search
          </button>
        </div>
      </section>

      {/* ===== LOWER FILTERS ===== */}
      <section className="flex flex-wrap justify-center gap-4 py-6 bg-white">
        <select
          className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        >
          <option>No. of Guests</option>
          <option>100 and Above</option>
          <option>500 and Above</option>
          <option>1000 and Above</option>
          <option>1500 and Above</option>
        </select>

        <select
          className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
          value={venueType}
          onChange={(e) => setVenueType(e.target.value)}
        >
          <option>Venue Type</option>
          <option>House of Worship</option>
          <option>Parks</option>
          <option>Farmhouses</option>
          <option>Hotels</option>
          <option>Country Club</option>
          <option>Clubs</option>
          <option>Barns</option>
          <option>Restaurants</option>
        </select>

        <select
          className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
          value={space}
          onChange={(e) => setSpace(e.target.value)}
        >
          <option>Space Preference</option>
          <option>Indoor</option>
          <option>Outdoor</option>
          <option>Lawn</option>
        </select>

        <select
          className="p-3 rounded-md bg-white text-gray-700 w-56 shadow focus:outline-none"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option>Rating</option>
          <option>5★ Rating</option>
          <option>4★ Rating</option>
          <option>3★ Rating</option>
          <option>2★ Rating</option>
          <option>1★ Rating</option>
        </select>

        <button className="p-3 px-6 bg-gray-300 rounded-md text-gray-900 font-semibold hover:bg-gray-400 transition">
          Search
        </button>
      </section>

      {/* ===== VENUE GRID SECTION ===== */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Wedding Venues</h2>
          <a href="#" className="text-gray-600 hover:underline">
            View All (22)
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {venues.map((venue, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
            >
              <div className="relative">
                <img
                  src={venue.img}
                  alt={venue.name}
                  className="w-full h-60 object-cover"
                />
                <span className="absolute bottom-2 right-3 text-white font-semibold text-sm bg-black/40 px-2 py-1 rounded">
                  Explore
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900">
                  {venue.name}
                </h3>
                <p className="text-black mt-1">
                  ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
                </p>
                <p className="text-gray-700 text-sm mt-1">Upto 500 Guests</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEEDBACK SECTION ===== */}
      <section className="max-w-6xl mx-auto px-6 py-10 bg-gray-50 border border-gray-300 mt-10">
        <div className="grid md:grid-cols-2 items-center gap-6">
          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src={makeup1}
              alt="Makeup"
              className="w-[300px] h-[300px] object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Yours Dreams, Our Dreams...
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              We love to hear from our precious users. For any feedback or
              queries simply write in to
            </p>
            <button className="bg-gray-300 text-black font-semibold px-8 py-2 rounded hover:bg-gray-400 transition">
              View
            </button>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Logo & Social */}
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
