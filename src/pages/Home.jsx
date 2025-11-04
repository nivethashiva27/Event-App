// // // // import React, { useState } from "react";
// // // // import candlelight from "../assets/candlelight.png";
// // // // import beachwed from "../assets/beachwed.png";
// // // // import sunbeach from "../assets/sunbeach.png";
// // // // import chruchmak from "../assets/chruchmak.png";
// // // // import celebrant from "../assets/celebrant.png";
// // // // import makeup from "../assets/makeup.png";
// // // // import whitechair from "../assets/whitechair.png";
// // // // import flowerdecor from "../assets/flowerdecor.png";

// // // // export default function Home() {
// // // //   // Dropdown states
// // // //   const [showCategory, setShowCategory] = useState(false);
// // // //   const [showLocation, setShowLocation] = useState(false);
// // // //   const [selectedCategory, setSelectedCategory] = useState("Select Category");
// // // //   const [selectedLocation, setSelectedLocation] = useState("Select Location");

// // // //   // Category Pagination
// // // //   const [categoryPage, setCategoryPage] = useState(1);

// // // //   // Venue Pagination
// // // //   const [venuePage, setVenuePage] = useState(1);

// // // //   const categoriesList = [
// // // //     "Decorators",
// // // //     "Venue Planners",
// // // //     "Choreographers",
// // // //     "Makeup Artist",
// // // //     "Bar Services",
// // // //     "Designers",
// // // //     "Celebrant",
// // // //     "Honeymoon",
// // // //     "Photographer",
// // // //     "Videographer",
// // // //   ];

// // // //   const locations = [
// // // //     "Chennai",
// // // //     "Mumbai",
// // // //     "Madurai",
// // // //     "Delhi",
// // // //     "Dubai",
// // // //     "Kanniyakumari",
// // // //     "Tirunelveli",
// // // //     "Bangalore",
// // // //     "Thiruvananthapuram",
// // // //     "Kochi",
// // // //   ];

// // // //   const categories = [
// // // //     { name: "DESTINATION WEDDINGS", image: beachwed },
// // // //     { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
// // // //     { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
// // // //     { name: "CELEBRANT", image: celebrant },
// // // //     { name: "MAKEUP ARTIST", image: makeup },
// // // //     { name: "WHITE CHAIRS DECOR", image: whitechair },
// // // //     { name: "FLOWER DECOR", image: flowerdecor },
// // // //   ];

// // // //   const venues = [
// // // //     { name: "DESTINATION WEDDINGS", image: beachwed },
// // // //     { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
// // // //     { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
// // // //     { name: "CELEBRANT", image: celebrant },
// // // //     { name: "MAKEUP ARTIST", image: makeup },
// // // //     { name: "WHITE CHAIRS DECOR", image: whitechair },
// // // //     { name: "FLOWER DECOR", image: flowerdecor },
// // // //   ];

// // // //   // Pagination logic
// // // //   const itemsPerPage = 4;
// // // //   const totalCategoryPages = Math.ceil(categories.length / itemsPerPage);
// // // //   const totalVenuePages = Math.ceil(venues.length / itemsPerPage);

// // // //   const categoryStart = (categoryPage - 1) * itemsPerPage;
// // // //   const visibleCategories = categories.slice(categoryStart, categoryStart + itemsPerPage);

// // // //   const venueStart = (venuePage - 1) * itemsPerPage;
// // // //   const visibleVenues = venues.slice(venueStart, venueStart + itemsPerPage);

// // // //   const nextCategoryPage = () => {
// // // //     if (categoryPage < totalCategoryPages) setCategoryPage(categoryPage + 1);
// // // //   };

// // // //   const prevCategoryPage = () => {
// // // //     if (categoryPage > 1) setCategoryPage(categoryPage - 1);
// // // //   };

// // // //   const nextVenuePage = () => {
// // // //     if (venuePage < totalVenuePages) setVenuePage(venuePage + 1);
// // // //   };

// // // //   const prevVenuePage = () => {
// // // //     if (venuePage > 1) setVenuePage(venuePage - 1);
// // // //   };

// // // //   return (
// // // //     <main className="w-full overflow-x-hidden">
// // // //       {/* ================= HERO SECTION ================= */}
// // // //       <section
// // // //         className="relative w-full h-[600px] bg-cover bg-center flex flex-col justify-center items-center text-center"
// // // //         style={{ backgroundImage: `url(${candlelight})` }}
// // // //       >
// // // //         <div className="absolute inset-0 bg-black bg-opacity-30"></div>
// // // //         <h1 className="relative text-white text-4xl md:text-5xl font-extrabold mb-10 z-10">
// // // //           Your Wedding, Your Way
// // // //         </h1>

// // // //         {/* Dropdowns */}
// // // //         <div className="relative flex flex-col md:flex-row gap-4 z-10">
// // // //           {/* Category Dropdown */}
// // // //           <div className="relative">
// // // //             <button
// // // //               onClick={() => {
// // // //                 setShowCategory(!showCategory);
// // // //                 setShowLocation(false);
// // // //               }}
// // // //               className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
// // // //             >
// // // //               {selectedCategory}
// // // //               <span className="text-gray-500 text-xl">▼</span>
// // // //             </button>

// // // //             {showCategory && (
// // // //               <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
// // // //                 {categoriesList.map((item, index) => (
// // // //                   <li
// // // //                     key={index}
// // // //                     onClick={() => {
// // // //                       setSelectedCategory(item);
// // // //                       setShowCategory(false);
// // // //                     }}
// // // //                     className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
// // // //                   >
// // // //                     {item}
// // // //                   </li>
// // // //                 ))}
// // // //               </ul>
// // // //             )}
// // // //           </div>

// // // //           {/* Location Dropdown */}
// // // //           <div className="relative">
// // // //             <button
// // // //               onClick={() => {
// // // //                 setShowLocation(!showLocation);
// // // //                 setShowCategory(false);
// // // //               }}
// // // //               className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
// // // //             >
// // // //               {selectedLocation}
// // // //               <span className="text-gray-500 text-xl">▼</span>
// // // //             </button>

// // // //             {showLocation && (
// // // //               <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
// // // //                 {locations.map((item, index) => (
// // // //                   <li
// // // //                     key={index}
// // // //                     onClick={() => {
// // // //                       setSelectedLocation(item);
// // // //                       setShowLocation(false);
// // // //                     }}
// // // //                     className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
// // // //                   >
// // // //                     {item}
// // // //                   </li>
// // // //                 ))}
// // // //               </ul>
// // // //             )}
// // // //           </div>

// // // //           {/* Search Button */}
// // // //           <button className="bg-gray-300 hover:bg-gray-400 text-white font-semibold px-10 py-3 rounded-md text-[16px] shadow-md transition-all duration-200">
// // // //             Search
// // // //           </button>
// // // //         </div>
// // // //       </section>

// // // //       {/* ================= BROWSE BY CATEGORY ================= */}
// // // //       <section className="py-14 px-8 bg-white">
// // // //         <div className="flex items-center justify-between mb-8">
// // // //           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
// // // //             Browse By Category
// // // //           </h2>
// // // //           <button className="text-gray-600 hover:underline text-sm font-medium">
// // // //             View All (10)
// // // //           </button>
// // // //         </div>

// // // //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
// // // //           {visibleCategories.map((item, index) => (
// // // //             <div key={index} className="text-center group">
// // // //               <div className="overflow-hidden rounded-md shadow-sm">
// // // //                 <img
// // // //                   src={item.image}
// // // //                   alt={item.name}
// // // //                   className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
// // // //                 />
// // // //               </div>
// // // //               <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
// // // //                 {item.name}
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {/* Pagination */}
// // // //         <div className="flex justify-center items-center gap-2 mt-10">
// // // //           <button
// // // //             onClick={prevCategoryPage}
// // // //             disabled={categoryPage === 1}
// // // //             className={`px-3 py-1 border rounded-md ${
// // // //               categoryPage === 1
// // // //                 ? "bg-gray-200 text-gray-400 cursor-not-allowed"
// // // //                 : "hover:bg-gray-100"
// // // //             }`}
// // // //           >
// // // //             «
// // // //           </button>

// // // //           {Array.from({ length: totalCategoryPages }).map((_, i) => (
// // // //             <button
// // // //               key={i}
// // // //               onClick={() => setCategoryPage(i + 1)}
// // // //               className={`px-3 py-1 border rounded-md ${
// // // //                 categoryPage === i + 1
// // // //                   ? "bg-black text-white"
// // // //                   : "hover:bg-gray-100"
// // // //               }`}
// // // //             >
// // // //               {i + 1}
// // // //             </button>
// // // //           ))}

// // // //           <button
// // // //             onClick={nextCategoryPage}
// // // //             disabled={categoryPage === totalCategoryPages}
// // // //             className={`px-3 py-1 border rounded-md ${
// // // //               categoryPage === totalCategoryPages
// // // //                 ? "bg-gray-200 text-gray-400 cursor-not-allowed"
// // // //                 : "hover:bg-gray-100"
// // // //             }`}
// // // //           >
// // // //             »
// // // //           </button>
// // // //         </div>
// // // //       </section>

// // // //       {/* ================= POPULAR VENUE ================= */}
// // // //       <section className="py-14 px-8 bg-white">
// // // //         <div className="flex items-center justify-between mb-8">
// // // //           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
// // // //             Popular Venue
// // // //           </h2>
// // // //           <button className="text-gray-600 hover:underline text-sm font-medium">
// // // //             View All (1000)
// // // //           </button>
// // // //         </div>

// // // //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
// // // //           {visibleVenues.map((item, index) => (
// // // //             <div key={index} className="text-center group">
// // // //               <div className="overflow-hidden rounded-md shadow-sm">
// // // //                 <img
// // // //                   src={item.image}
// // // //                   alt={item.name}
// // // //                   className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
// // // //                 />
// // // //               </div>
// // // //               <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
// // // //                 {item.name}
// // // //               </p>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {/* Pagination */}
// // // //         <div className="flex justify-center items-center gap-2 mt-10">
// // // //           <button
// // // //             onClick={prevVenuePage}
// // // //             disabled={venuePage === 1}
// // // //             className={`px-3 py-1 border rounded-md ${
// // // //               venuePage === 1
// // // //                 ? "bg-gray-200 text-gray-400 cursor-not-allowed"
// // // //                 : "hover:bg-gray-100"
// // // //             }`}
// // // //           >
// // // //             «
// // // //           </button>

// // // //           {Array.from({ length: totalVenuePages }).map((_, i) => (
// // // //             <button
// // // //               key={i}
// // // //               onClick={() => setVenuePage(i + 1)}
// // // //               className={`px-3 py-1 border rounded-md ${
// // // //                 venuePage === i + 1
// // // //                   ? "bg-black text-white"
// // // //                   : "hover:bg-gray-100"
// // // //               }`}
// // // //             >
// // // //               {i + 1}
// // // //             </button>
// // // //           ))}

// // // //           <button
// // // //             onClick={nextVenuePage}
// // // //             disabled={venuePage === totalVenuePages}
// // // //             className={`px-3 py-1 border rounded-md ${
// // // //               venuePage === totalVenuePages
// // // //                 ? "bg-gray-200 text-gray-400 cursor-not-allowed"
// // // //                 : "hover:bg-gray-100"
// // // //             }`}
// // // //           >
// // // //             »
// // // //           </button>
// // // //         </div>
// // // //       </section>
// // // //     </main>
// // // //   );
// // // // }





















// // // import React, { useState } from "react";
// // // import { useNavigate } from "react-router-dom";

// // // import candlelight from "../assets/candlelight.png";
// // // import beachwed from "../assets/beachwed.png";
// // // import sunbeach from "../assets/sunbeach.png";
// // // import chruchmak from "../assets/chruchmak.png";
// // // import celebrant from "../assets/celebrant.png";
// // // import makeup from "../assets/makeup.png";
// // // import whitechair from "../assets/whitechair.png";
// // // import flowerdecor from "../assets/flowerdecor.png";
// // // import homam from "../assets/homam.png"; // new image for after venue
// // // import specs from "../assets/specs.png";
// // // import kssweds from "../assets/kssweds.png";
// // // import home1 from "../assets/home1.png";
// // // import home2 from "../assets/home2.png";
// // // import home4 from "../assets/home4.png";
// // // import home5 from "../assets/home5.png";
// // // import twohands1 from "../assets/twohands1.png";
// // // import chruchjoy from "../assets/chruchjoy.png";

// // // export default function Home() {
// // //   const navigate = useNavigate();

// // //   // Dropdown states
// // //   const [showCategory, setShowCategory] = useState(false);
// // //   const [showLocation, setShowLocation] = useState(false);
// // //   const [selectedCategory, setSelectedCategory] = useState("Select Category");
// // //   const [selectedLocation, setSelectedLocation] = useState("Select Location");

// // //   // Category Pagination
// // //   const [categoryPage, setCategoryPage] = useState(1);
// // //   const [venuePage, setVenuePage] = useState(1);

// // //   const categoriesList = [
// // //     "Decorators",
// // //     "Venue Planners",
// // //     "Choreographers",
// // //     "Makeup Artist",
// // //     "Bar Services",
// // //     "Designers",
// // //     "Celebrant",
// // //     "Honeymoon",
// // //     "Photographer",
// // //     "Videographer",
// // //   ];

// // //   const locations = [
// // //     "Chennai",
// // //     "Mumbai",
// // //     "Madurai",
// // //     "Delhi",
// // //     "Dubai",
// // //     "Kanniyakumari",
// // //     "Tirunelveli",
// // //     "Bangalore",
// // //     "Thiruvananthapuram",
// // //     "Kochi",
// // //   ];

// // //   const categories = [
// // //     { name: "DESTINATION WEDDINGS", image: beachwed },
// // //     { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
// // //     { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
// // //     { name: "CELEBRANT", image: celebrant },
// // //     { name: "MAKEUP ARTIST", image: makeup },
// // //     { name: "WHITE CHAIRS DECOR", image: whitechair },
// // //     { name: "FLOWER DECOR", image: flowerdecor },
// // //   ];

// // //   const venues = [
// // //     { name: "DESTINATION WEDDINGS", image: beachwed },
// // //     { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
// // //     { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
// // //     { name: "CELEBRANT", image: celebrant },
// // //     { name: "MAKEUP ARTIST", image: makeup },
// // //     { name: "WHITE CHAIRS DECOR", image: whitechair },
// // //     { name: "FLOWER DECOR", image: flowerdecor },
// // //   ];

// // //   // Pagination logic
// // //   const itemsPerPage = 4;
// // //   const totalCategoryPages = Math.ceil(categories.length / itemsPerPage);
// // //   const totalVenuePages = Math.ceil(venues.length / itemsPerPage);

// // //   const visibleCategories = categories.slice(
// // //     (categoryPage - 1) * itemsPerPage,
// // //     categoryPage * itemsPerPage
// // //   );
// // //   const visibleVenues = venues.slice(
// // //     (venuePage - 1) * itemsPerPage,
// // //     venuePage * itemsPerPage
// // //   );

// // //   return (
// // //     <main className="w-full overflow-x-hidden bg-white">
// // //       {/* ================= HERO SECTION ================= */}
// // //       <section
// // //         className="relative w-full h-[600px] bg-cover bg-center flex flex-col justify-center items-center text-center"
// // //         style={{ backgroundImage: `url(${candlelight})` }}
// // //       >
// // //         <div className="absolute inset-0 bg-black bg-opacity-30"></div>
// // //         <h1 className="relative text-white text-4xl md:text-5xl font-extrabold mb-10 z-10">
// // //           Your Wedding, Your Way
// // //         </h1>

// // //         {/* Dropdowns */}
// // //         <div className="relative flex flex-col md:flex-row gap-4 z-10">
// // //           {/* Category Dropdown */}
// // //           <div className="relative">
// // //             <button
// // //               onClick={() => {
// // //                 setShowCategory(!showCategory);
// // //                 setShowLocation(false);
// // //               }}
// // //               className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
// // //             >
// // //               {selectedCategory}
// // //               <span className="text-gray-500 text-xl">▼</span>
// // //             </button>

// // //             {showCategory && (
// // //               <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
// // //                 {categoriesList.map((item, index) => (
// // //                   <li
// // //                     key={index}
// // //                     onClick={() => {
// // //                       setSelectedCategory(item);
// // //                       setShowCategory(false);
// // //                     }}
// // //                     className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
// // //                   >
// // //                     {item}
// // //                   </li>
// // //                 ))}
// // //               </ul>
// // //             )}
// // //           </div>

// // //           {/* Location Dropdown */}
// // //           <div className="relative">
// // //             <button
// // //               onClick={() => {
// // //                 setShowLocation(!showLocation);
// // //                 setShowCategory(false);
// // //               }}
// // //               className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
// // //             >
// // //               {selectedLocation}
// // //               <span className="text-gray-500 text-xl">▼</span>
// // //             </button>

// // //             {showLocation && (
// // //               <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
// // //                 {locations.map((item, index) => (
// // //                   <li
// // //                     key={index}
// // //                     onClick={() => {
// // //                       setSelectedLocation(item);
// // //                       setShowLocation(false);
// // //                     }}
// // //                     className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
// // //                   >
// // //                     {item}
// // //                   </li>
// // //                 ))}
// // //               </ul>
// // //             )}
// // //           </div>

// // //           {/* Search Button */}
// // //           <button className="bg-gray-300 hover:bg-gray-400 text-white font-semibold px-10 py-3 rounded-md text-[16px] shadow-md transition-all duration-200">
// // //             Search
// // //           </button>
// // //         </div>
// // //       </section>

// // //       {/* ================= BROWSE BY CATEGORY ================= */}
// // //       <section className="py-14 px-8">
// // //         <div className="flex items-center justify-between mb-8">
// // //           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
// // //             Browse By Category
// // //           </h2>
// // //           <button
// // //             onClick={() => navigate("/suppliers")}
// // //             className="text-gray-600 hover:underline text-sm font-medium"
// // //           >
// // //             View All (10)
// // //           </button>
// // //         </div>

// // //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
// // //           {visibleCategories.map((item, index) => (
// // //             <div key={index} className="text-center group">
// // //               <div className="overflow-hidden rounded-md shadow-sm">
// // //                 <img
// // //                   src={item.image}
// // //                   alt={item.name}
// // //                   className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
// // //                 />
// // //               </div>
// // //               <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
// // //                 {item.name}
// // //               </p>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>

// // //       {/* ================= POPULAR VENUE ================= */}
// // //       <section className="py-14 px-8">
// // //         <div className="flex items-center justify-between mb-8">
// // //           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
// // //             Popular Venue
// // //           </h2>
// // //           <button
// // //             onClick={() => navigate("/venue")}
// // //             className="text-gray-600 hover:underline text-sm font-medium"
// // //           >
// // //             View All (1000)
// // //           </button>
// // //         </div>

// // //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
// // //           {visibleVenues.map((item, index) => (
// // //             <div key={index} className="text-center group">
// // //               <div className="overflow-hidden rounded-md shadow-sm">
// // //                 <img
// // //                   src={item.image}
// // //                   alt={item.name}
// // //                   className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
// // //                 />
// // //               </div>
// // //               <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
// // //                 {item.name}
// // //               </p>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>

// // //     {/* ================= AFTER POPULAR VENUE (HOMAM SECTION) ================= */}
// // // <section className="flex flex-col md:flex-row items-center justify-start bg-gray-50 border border-gray-400 px-8 py-10 mx-8 my-12">
// // //   {/* Image */}
// // //   <img
// // //     src={homam}
// // //     alt="Homam Ceremony"
// // //     className="w-full md:w-[350px] rounded-sm object-cover shadow-sm"
// // //   />

// // //   {/* Text Content */}
// // //   <div className="md:ml-12 mt-8 md:mt-0 text-center md:text-left">
// // //     <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
// // //       Yours Dreams, Our Dreams...
// // //     </h2>
// // //     <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
// // //       The "best" wedding photography style is subjective and depends on
// // //       the couple's preferences.
// // //     </p>

// // //     {/* View Button */}
// // //     <div className="mt-10">
// // //       <button
// // //         onClick={() => navigate("/suppliers")}
// // //         className="bg-gray-300 hover:bg-gray-400 text-black font-semibold text-lg px-16 py-3 transition"
// // //       >
// // //         View
// // //       </button>
// // //     </div>
// // //   </div>
// // // </section>
// // // {/* ================= FEATURED VIDEOS SECTION ================= */}
// // // <section className="py-14 px-10 bg-white">
// // //   {/* Header */}
// // //   <div className="flex items-center justify-between mb-8">
// // //     <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
// // //       Featured Videos
// // //     </h2>
// // //     <button
// // //       onClick={() => navigate("/venue")}
// // //       className="text-gray-800 hover:underline text-sm font-medium"
// // //     >
// // //       View All (50)
// // //     </button>
// // //   </div>

// // //   {/* Video Grid */}
// // //   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
// // //     {[
// // //       { name: "Wedding Video", image: require("../assets/specs.png") },
// // //       { name: "Viedo", image: require("../assets/kssweds.png") },
// // //       { name: "Viedo", image: require("../assets/home1.png") },
// // //       { name: "Viedo", image: require("../assets/home2.png") },
// // //       { name: "ghhhj", image: require("../assets/home4.png") },
// // //       { name: "jjjjkk", image: require("../assets/twohands1.png") },
// // //       { name: "jjikk", image: require("../assets/chruchjoy.png") },
// // //     ].map((item, index) => (
// // //       <div
// // //         key={index}
// // //         className="border border-gray-300 rounded-md overflow-hidden shadow-sm hover:shadow-md transition"
// // //       >
// // //         <img
// // //           src={item.image}
// // //           alt={item.name}
// // //           className="w-full h-[220px] object-cover"
// // //         />
// // //         <p className="text-center text-[16px] font-medium text-gray-900 py-3">
// // //           {item.name}
// // //         </p>
// // //       </div>
// // //     ))}
// // //   </div>
// // // </section>

// // //     </main>
// // //   );
// // // }





















// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // import candlelight from "../assets/candlelight.png";
// // import beachwed from "../assets/beachwed.png";
// // import sunbeach from "../assets/sunbeach.png";
// // import chruchmak from "../assets/chruchmak.png";
// // import celebrant from "../assets/celebrant.png";
// // import makeup from "../assets/makeup.png";
// // import whitechair from "../assets/whitechair.png";
// // import flowerdecor from "../assets/flowerdecor.png";
// // import homam from "../assets/homam.png";

// // // Featured video images
// // import specs from "../assets/specs.png";
// // import kssweds from "../assets/kssweds.png";
// // import home1 from "../assets/home1.png";
// // import home2 from "../assets/home2.png";
// // import home4 from "../assets/home4.png";
// // import home5 from "../assets/home5.png";
// // import twohands1 from "../assets/twohands1.png";
// // import chruchjoy from "../assets/chruchjoy.png";

// // export default function Home() {
// //   const navigate = useNavigate();

// //   // Dropdown states
// //   const [showCategory, setShowCategory] = useState(false);
// //   const [showLocation, setShowLocation] = useState(false);
// //   const [selectedCategory, setSelectedCategory] = useState("Select Category");
// //   const [selectedLocation, setSelectedLocation] = useState("Select Location");

// //   // Category Pagination
// //   const [categoryPage, setCategoryPage] = useState(1);
// //   const [venuePage, setVenuePage] = useState(1);

// //   const categoriesList = [
// //     "Decorators",
// //     "Venue Planners",
// //     "Choreographers",
// //     "Makeup Artist",
// //     "Bar Services",
// //     "Designers",
// //     "Celebrant",
// //     "Honeymoon",
// //     "Photographer",
// //     "Videographer",
// //   ];

// //   const locations = [
// //     "Chennai",
// //     "Mumbai",
// //     "Madurai",
// //     "Delhi",
// //     "Dubai",
// //     "Kanniyakumari",
// //     "Tirunelveli",
// //     "Bangalore",
// //     "Thiruvananthapuram",
// //     "Kochi",
// //   ];

// //   const categories = [
// //     { name: "DESTINATION WEDDINGS", image: beachwed },
// //     { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
// //     { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
// //     { name: "CELEBRANT", image: celebrant },
// //     { name: "MAKEUP ARTIST", image: makeup },
// //     { name: "WHITE CHAIRS DECOR", image: whitechair },
// //     { name: "FLOWER DECOR", image: flowerdecor },
// //   ];

// //   const venues = [
// //     { name: "DESTINATION WEDDINGS", image: beachwed },
// //     { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
// //     { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
// //     { name: "CELEBRANT", image: celebrant },
// //     { name: "MAKEUP ARTIST", image: makeup },
// //     { name: "WHITE CHAIRS DECOR", image: whitechair },
// //     { name: "FLOWER DECOR", image: flowerdecor },
// //   ];

// //   // Pagination logic
// //   const itemsPerPage = 4;
// //   const totalCategoryPages = Math.ceil(categories.length / itemsPerPage);
// //   const totalVenuePages = Math.ceil(venues.length / itemsPerPage);

// //   const visibleCategories = categories.slice(
// //     (categoryPage - 1) * itemsPerPage,
// //     categoryPage * itemsPerPage
// //   );
// //   const visibleVenues = venues.slice(
// //     (venuePage - 1) * itemsPerPage,
// //     venuePage * itemsPerPage
// //   );

// //   // Featured videos array
// //   const featuredVideos = [
// //     { name: "video", image: specs },
// //     { name: "video", image: kssweds },
// //     { name: "", image: home1 },
// //     { name: "", image: home2 },
// //     { name: "", image: home4 },
// //     { name: "", image: home5 },
// //     { name: "jjjjkk", image: twohands1 },
// //     { name: "jjikk", image: chruchjoy },
// //   ];

// //   return (
// //     <main className="w-full overflow-x-hidden bg-white">
// //       {/* ================= HERO SECTION ================= */}
// //       <section
// //         className="relative w-full h-[600px] bg-cover bg-center flex flex-col justify-center items-center text-center"
// //         style={{ backgroundImage: `url(${candlelight})` }}
// //       >
// //         <div className="absolute inset-0 bg-black bg-opacity-30"></div>
// //         <h1 className="relative text-white text-4xl md:text-5xl font-extrabold mb-10 z-10">
// //           Your Wedding, Your Way
// //         </h1>

// //         {/* Dropdowns */}
// //         <div className="relative flex flex-col md:flex-row gap-4 z-10">
// //           {/* Category Dropdown */}
// //           <div className="relative">
// //             <button
// //               onClick={() => {
// //                 setShowCategory(!showCategory);
// //                 setShowLocation(false);
// //               }}
// //               className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
// //             >
// //               {selectedCategory}
// //               <span className="text-gray-500 text-xl">▼</span>
// //             </button>

// //             {showCategory && (
// //               <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
// //                 {categoriesList.map((item, index) => (
// //                   <li
// //                     key={index}
// //                     onClick={() => {
// //                       setSelectedCategory(item);
// //                       setShowCategory(false);
// //                     }}
// //                     className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
// //                   >
// //                     {item}
// //                   </li>
// //                 ))}
// //               </ul>
// //             )}
// //           </div>

// //           {/* Location Dropdown */}
// //           <div className="relative">
// //             <button
// //               onClick={() => {
// //                 setShowLocation(!showLocation);
// //                 setShowCategory(false);
// //               }}
// //               className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
// //             >
// //               {selectedLocation}
// //               <span className="text-gray-500 text-xl">▼</span>
// //             </button>

// //             {showLocation && (
// //               <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
// //                 {locations.map((item, index) => (
// //                   <li
// //                     key={index}
// //                     onClick={() => {
// //                       setSelectedLocation(item);
// //                       setShowLocation(false);
// //                     }}
// //                     className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
// //                   >
// //                     {item}
// //                   </li>
// //                 ))}
// //               </ul>
// //             )}
// //           </div>

// //           {/* Search Button */}
// //           <button className="bg-gray-300 hover:bg-gray-400 text-white font-semibold px-10 py-3 rounded-md text-[16px] shadow-md transition-all duration-200">
// //             Search
// //           </button>
// //         </div>
// //       </section>

// //       {/* ================= BROWSE BY CATEGORY ================= */}
// //       <section className="py-14 px-8">
// //         <div className="flex items-center justify-between mb-8">
// //           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
// //             Browse By Category
// //           </h2>
// //           <button
// //             onClick={() => navigate("/suppliers")}
// //             className="text-gray-600 hover:underline text-sm font-medium"
// //           >
// //             View All (10)
// //           </button>
// //         </div>

// //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
// //           {visibleCategories.map((item, index) => (
// //             <div key={index} className="text-center group">
// //               <div className="overflow-hidden rounded-md shadow-sm">
// //                 <img
// //                   src={item.image}
// //                   alt={item.name}
// //                   className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
// //                 />
// //               </div>
// //               <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
// //                 {item.name}
// //               </p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ================= POPULAR VENUE ================= */}
// //       <section className="py-14 px-8">
// //         <div className="flex items-center justify-between mb-8">
// //           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
// //             Popular Venue
// //           </h2>
// //           <button
// //             onClick={() => navigate("/venue")}
// //             className="text-gray-600 hover:underline text-sm font-medium"
// //           >
// //             View All (1000)
// //           </button>
// //         </div>

// //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
// //           {visibleVenues.map((item, index) => (
// //             <div key={index} className="text-center group">
// //               <div className="overflow-hidden rounded-md shadow-sm">
// //                 <img
// //                   src={item.image}
// //                   alt={item.name}
// //                   className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
// //                 />
// //               </div>
// //               <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
// //                 {item.name}
// //               </p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ================= AFTER POPULAR VENUE (HOMAM SECTION) ================= */}
// //       <section className="flex flex-col md:flex-row items-center justify-start bg-gray-50 border border-gray-400 px-8 py-10 mx-8 my-12">
// //         <img
// //           src={homam}
// //           alt="Homam Ceremony"
// //           className="w-full md:w-[350px] rounded-sm object-cover shadow-sm"
// //         />
// //         <div className="md:ml-12 mt-8 md:mt-0 text-center md:text-left">
// //           <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
// //             Yours Dreams, Our Dreams...
// //           </h2>
// //           <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
// //             The "best" wedding photography style is subjective and depends on
// //             the couple's preferences.
// //           </p>
// //           <div className="mt-10">
// //             <button
// //               onClick={() => navigate("/suppliers")}
// //               className="bg-gray-300 hover:bg-gray-400 text-black font-semibold text-lg px-16 py-3 transition"
// //             >
// //               View
// //             </button>
// //           </div>
// //         </div>
// //       </section>

// //       {/* ================= FEATURED VIDEOS SECTION ================= */}
// //       <section className="py-14 px-10 bg-white">
// //         <div className="flex items-center justify-between mb-8">
// //           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
// //             Featured Videos
// //           </h2>
// //           <button
// //             onClick={() => navigate("/venue")}
// //             className="text-gray-800 hover:underline text-sm font-medium"
// //           >
// //             View All (50)
// //           </button>
// //         </div>

// //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
// //           {featuredVideos.map((item, index) => (
// //             <div
// //               key={index}
// //               className="border border-gray-300 rounded-md overflow-hidden shadow-sm hover:shadow-md transition"
// //             >
// //               <img
// //                 src={item.image}
// //                 alt={item.name}
// //                 className="w-full h-[220px] object-cover"
// //               />
// //               <p className="text-center text-[16px] font-medium text-gray-900 py-3">
// //                 {item.name}
// //               </p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>



// //       {/* ================= REVIEWS SECTION ================= */}
// //      <section className="py-20 bg-white">
// //        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-12">
// //          Reviews
// //      </h2>

// //   <div className="flex flex-col items-center relative">
// //     {/* Review Card */}
// //     <div className="relative bg-gray-100 shadow-md rounded-2xl p-8 max-w-2xl text-center">
// //       {/* Profile image */}
// //       <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
// //         <img
// //           src="https://i.pravatar.cc/100?img=1"
// //           alt="Celin"
// //           className="w-16 h-16 rounded-full border-4 border-white shadow-md"
// //         />
// //       </div>

// //       <h3 className="text-lg font-semibold text-gray-900 mt-8">Celin</h3>
// //       <p className="text-gray-700 mt-3">
// //         Aihole is one of the least explored architectural treasures in
// //         Karnataka, offering a wedding experience like no other amidst ancient
// //         temples and carvings.
// //       </p>

// //       {/* Arrows */}
// //       <div className="absolute -left-10 top-1/2 transform -translate-y-1/2">
// //         <button className="bg-black text-white rounded-full p-2">
// //           <span className="text-lg">‹</span>
// //         </button>
// //       </div>
// //       <div className="absolute -right-10 top-1/2 transform -translate-y-1/2">
// //         <button className="bg-black text-white rounded-full p-2">
// //           <span className="text-lg">›</span>
// //         </button>
// //       </div>
// //     </div>

// //     {/* Dots */}
// //     <div className="flex gap-2 mt-6">
// //       <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
// //       <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
// //       <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
// //     </div>
// //   </div>
// // </section>




// // {/* ================= FOOTER SECTION ================= */}
// // <footer className="bg-gray-50 border-t border-gray-200 py-12 px-10">
// //   <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
// //     {/* Logo & Social Media */}
// //     <div>
// //       <h2 className="text-3xl font-extrabold text-gray-900 mb-3">
// //         <span className="text-pink-500">One</span> Event
// //       </h2>
// //       <h4 className="font-semibold text-gray-800 mb-2">Social Media</h4>
// //       <div className="flex gap-4 text-gray-700 text-xl">
// //         <a href="#" className="hover:text-pink-500">
// //           <i className="fab fa-facebook-f"></i>
// //         </a>
// //         <a href="#" className="hover:text-pink-500">
// //           <i className="fab fa-twitter"></i>
// //         </a>
// //         <a href="#" className="hover:text-pink-500">
// //           <i className="fab fa-linkedin-in"></i>
// //         </a>
// //         <a href="#" className="hover:text-pink-500">
// //           <i className="fab fa-instagram"></i>
// //         </a>
// //       </div>
// //     </div>

// //     {/* Venues */}
// //     <div>
// //       <h4 className="font-bold mb-3 text-gray-900">Venues</h4>
// //       <ul className="space-y-2 text-gray-700">
// //         <li>Chennai</li>
// //         <li>Mumbai</li>
// //         <li>Dubai</li>
// //         <li>Delhi</li>
// //         <li>Madurai</li>
// //         <li>Kanniyakumari</li>
// //       </ul>
// //     </div>

// //     {/* Suppliers */}
// //     <div>
// //       <h4 className="font-bold mb-3 text-gray-900">Suppliers</h4>
// //       <ul className="space-y-2 text-gray-700">
// //         <li>Photographers</li>
// //         <li>Decorators</li>
// //         <li>Venues Planner</li>
// //         <li>Choreographers</li>
// //         <li>Designers</li>
// //         <li>Makeup Artists</li>
// //       </ul>
// //     </div>

// //     {/* Quick Links */}
// //     <div>
// //       <h4 className="font-bold mb-3 text-gray-900">Quick Links</h4>
// //       <ul className="space-y-2 text-gray-700">
// //         <li>About Us</li>
// //         <li>Careers</li>
// //         <li>Contact Us</li>
// //         <li>Privacy Policy</li>
// //         <li>Terms & Conditions</li>
// //       </ul>

// //       {/* Newsletter */}
// //       <div className="mt-6">
// //         <h4 className="font-bold mb-3 text-gray-900">Newsletter</h4>
// //         <p className="text-sm text-gray-600 mb-3">
// //           Subscribe To Get Latest Media Updates
// //         </p>
// //         <button className="border border-gray-500 px-5 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
// //           Live Chat
// //         </button>
// //       </div>
// //     </div>
// //   </div>

// //   {/* Bottom Line */}
// //   <div className="text-center mt-10 text-sm text-gray-500">
// //     Made with love by{" "}
// //     <a href="#" className="underline text-gray-700 hover:text-pink-500">
// //       thecreation.design
// //     </a>
// //   </div>
// // </footer>

// //     </main>
// //   );
// // }




















// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Assets
// import candlelight from "../assets/candlelight.png";
// import beachwed from "../assets/beachwed.png";
// import sunbeach from "../assets/sunbeach.png";
// import chruchmak from "../assets/chruchmak.png";
// import celebrant from "../assets/celebrant.png";
// import makeup from "../assets/makeup.png";
// import whitechair from "../assets/whitechair.png";
// import flowerdecor from "../assets/flowerdecor.png";
// import homam from "../assets/homam.png";
// import specs from "../assets/specs.png";
// import kssweds from "../assets/kssweds.png";
// import home1 from "../assets/home1.png";
// import home2 from "../assets/home2.png";
// import home4 from "../assets/home4.png";
// import home5 from "../assets/home5.png";
// import twohands1 from "../assets/twohands1.png";
// import chruchjoy from "../assets/chruchjoy.png";
// import logo from "../assets/logo.png"; // ✅ Add your logo here

// export default function Home() {
//   const navigate = useNavigate();

//   const [showCategory, setShowCategory] = useState(false);
//   const [showLocation, setShowLocation] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("Select Category");
//   const [selectedLocation, setSelectedLocation] = useState("Select Location");

//   const [categoryPage, setCategoryPage] = useState(1);
//   const [venuePage, setVenuePage] = useState(1);

//   const categoriesList = [
//     "Decorators",
//     "Venue Planners",
//     "Choreographers",
//     "Makeup Artist",
//     "Bar Services",
//     "Designers",
//     "Celebrant",
//     "Honeymoon",
//     "Photographer",
//     "Videographer",
//   ];

//   const locations = [
//     "Chennai",
//     "Mumbai",
//     "Madurai",
//     "Delhi",
//     "Dubai",
//     "Kanniyakumari",
//     "Tirunelveli",
//     "Bangalore",
//     "Thiruvananthapuram",
//     "Kochi",
//   ];

//   const categories = [
//     { name: "DESTINATION WEDDINGS", image: beachwed },
//     { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
//     { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
//     { name: "CELEBRANT", image: celebrant },
//     { name: "MAKEUP ARTIST", image: makeup },
//     { name: "WHITE CHAIRS DECOR", image: whitechair },
//     { name: "FLOWER DECOR", image: flowerdecor },
//   ];

//   const venues = [
//     { name: "DESTINATION WEDDINGS", image: beachwed },
//     { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
//     { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
//     { name: "CELEBRANT", image: celebrant },
//     { name: "MAKEUP ARTIST", image: makeup },
//     { name: "WHITE CHAIRS DECOR", image: whitechair },
//     { name: "FLOWER DECOR", image: flowerdecor },
//   ];

//   const itemsPerPage = 4;
//   const totalCategoryPages = Math.ceil(categories.length / itemsPerPage);
//   const totalVenuePages = Math.ceil(venues.length / itemsPerPage);

//   const visibleCategories = categories.slice(
//     (categoryPage - 1) * itemsPerPage,
//     categoryPage * itemsPerPage
//   );
//   const visibleVenues = venues.slice(
//     (venuePage - 1) * itemsPerPage,
//     venuePage * itemsPerPage
//   );

//   const featuredVideos = [
//     { name: "Wedding Video", image: specs },
//     { name: "Video", image: kssweds },
//     { name: "Video", image: home1 },
//     { name: "Video", image: home2 },
//     { name: "Video", image: home4 },
//     { name: "Video", image: home5 },
//     { name: "Video", image: twohands1 },
//     { name: "Video", image: chruchjoy },
//   ];

//   return (
//     <main className="w-full overflow-x-hidden bg-white">
//       {/* ================= HERO SECTION ================= */}
//       <section
//         className="relative w-full h-[600px] bg-cover bg-center flex flex-col justify-center items-center text-center"
//         style={{ backgroundImage: `url(${candlelight})` }}
//       >
//         <div className="absolute inset-0 bg-black bg-opacity-30"></div>
//         <h1 className="relative text-white text-4xl md:text-5xl font-extrabold mb-10 z-10">
//           Your Wedding, Your Way
//         </h1>

//         {/* Dropdowns */}
//         <div className="relative flex flex-col md:flex-row gap-4 z-10">
//           {/* Category Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => {
//                 setShowCategory(!showCategory);
//                 setShowLocation(false);
//               }}
//               className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
//             >
//               {selectedCategory}
//               <span className="text-gray-500 text-xl">▼</span>
//             </button>

//             {showCategory && (
//               <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
//                 {categoriesList.map((item, index) => (
//                   <li
//                     key={index}
//                     onClick={() => {
//                       setSelectedCategory(item);
//                       setShowCategory(false);
//                     }}
//                     className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           {/* Location Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => {
//                 setShowLocation(!showLocation);
//                 setShowCategory(false);
//               }}
//               className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
//             >
//               {selectedLocation}
//               <span className="text-gray-500 text-xl">▼</span>
//             </button>

//             {showLocation && (
//               <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
//                 {locations.map((item, index) => (
//                   <li
//                     key={index}
//                     onClick={() => {
//                       setSelectedLocation(item);
//                       setShowLocation(false);
//                     }}
//                     className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
//                   >
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           {/* Search Button */}
//           <button className="bg-gray-300 hover:bg-gray-400 text-white font-semibold px-10 py-3 rounded-md text-[16px] shadow-md transition-all duration-200">
//             Search
//           </button>
//         </div>
//       </section>

//       {/* ================= BROWSE BY CATEGORY ================= */}
//       <section className="py-14 px-8">
//         <div className="flex items-center justify-between mb-8">
//           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
//             Browse By Category
//           </h2>
//           <button
//             onClick={() => navigate("/suppliers")}
//             className="text-gray-600 hover:underline text-sm font-medium"
//           >
//             View All (10)
//           </button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {visibleCategories.map((item, index) => (
//             <div key={index} className="text-center group">
//               <div className="overflow-hidden rounded-md shadow-sm">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
//                 />
//               </div>
//               <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
//                 {item.name}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ================= POPULAR VENUE ================= */}
//       <section className="py-14 px-8">
//         <div className="flex items-center justify-between mb-8">
//           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
//             Popular Venue
//           </h2>
//           <button
//             onClick={() => navigate("/venue")}
//             className="text-gray-600 hover:underline text-sm font-medium"
//           >
//             View All (1000)
//           </button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {visibleVenues.map((item, index) => (
//             <div key={index} className="text-center group">
//               <div className="overflow-hidden rounded-md shadow-sm">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
//                 />
//               </div>
//               <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
//                 {item.name}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ================= AFTER POPULAR VENUE (HOMAM SECTION) ================= */}
//       <section className="flex flex-col md:flex-row items-center justify-start bg-gray-50 border border-gray-400 px-8 py-10 mx-8 my-12">
//         <img
//           src={homam}
//           alt="Homam Ceremony"
//           className="w-full md:w-[350px] rounded-sm object-cover shadow-sm"
//         />
//         <div className="md:ml-12 mt-8 md:mt-0 text-center md:text-left">
//           <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
//             Yours Dreams, Our Dreams...
//           </h2>
//           <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
//             The "best" wedding photography style is subjective and depends on
//             the couple's preferences.
//           </p>
//           <div className="mt-10">
//             <button
//               onClick={() => navigate("/suppliers")}
//               className="bg-gray-300 hover:bg-gray-400 text-black font-semibold text-lg px-16 py-3 transition"
//             >
//               View
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* ================= FEATURED VIDEOS SECTION ================= */}
//       <section className="py-14 px-10 bg-white">
//         <div className="flex items-center justify-between mb-8">
//           <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
//             Featured Videos
//           </h2>
//           <button
//             onClick={() => navigate("/venue")}
//             className="text-gray-800 hover:underline text-sm font-medium"
//           >
//             View All (50)
//           </button>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {featuredVideos.map((item, index) => (
//             <div
//               key={index}
//               className="border border-gray-300 rounded-md overflow-hidden shadow-sm hover:shadow-md transition"
//             >
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="w-full h-[220px] object-cover"
//               />
//               <p className="text-center text-[16px] font-medium text-gray-900 py-3">
//                 {item.name}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ================= REVIEWS SECTION ================= */}
//       <section className="py-20 bg-white">
//         <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-12">
//           Reviews
//         </h2>

//         <div className="flex flex-col items-center relative">
//           <div className="relative bg-gray-100 shadow-md rounded-2xl p-8 max-w-2xl text-center">
//             <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
//               <img
//                 src="https://i.pravatar.cc/100?img=1"
//                 alt="Celin"
//                 className="w-16 h-16 rounded-full border-4 border-white shadow-md"
//               />
//             </div>

//             <h3 className="text-lg font-semibold text-gray-900 mt-8">Celin</h3>
//             <p className="text-gray-700 mt-3">
//               Aihole is one of the least explored architectural treasures in
//               Karnataka, offering a wedding experience like no other amidst
//               ancient temples and carvings.
//             </p>

//             <div className="absolute -left-10 top-1/2 transform -translate-y-1/2">
//               <button className="bg-black text-white rounded-full p-2">
//                 <span className="text-lg">‹</span>
//               </button>
//             </div>
//             <div className="absolute -right-10 top-1/2 transform -translate-y-1/2">
//               <button className="bg-black text-white rounded-full p-2">
//                 <span className="text-lg">›</span>
//               </button>
//             </div>
//           </div>

//           <div className="flex gap-2 mt-6">
//             <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
//             <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
//             <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
//           </div>
//         </div>
//       </section>

//          {/* ================= FOOTER SECTION ================= */}
// <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6 md:px-10">
//   <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
//     {/* ===== Left Column (Logo + Social Media) ===== */}
//     <div>
//       <img
//         src={logo}
//         alt="One Event Logo"
//         className="w-32 mb-4 mx-auto md:mx-0"
//       />
//       <h4 className="font-semibold text-gray-800 mb-2 text-center md:text-left">
//         Social Media
//       </h4>
//       <div className="flex justify-center md:justify-start gap-4 text-gray-700 text-xl">
//         <a href="#" className="hover:text-pink-500">
//           <i className="fab fa-facebook-f"></i>
//         </a>
//         <a href="#" className="hover:text-pink-500">
//           <i className="fab fa-twitter"></i>
//         </a>
//         <a href="#" className="hover:text-pink-500">
//           <i className="fab fa-linkedin-in"></i>
//         </a>
//         <a href="#" className="hover:text-pink-500">
//           <i className="fab fa-instagram"></i>
//         </a>
//       </div>
//     </div>

//     {/* ===== Venues ===== */}
//     <div>
//       <h4 className="font-bold mb-3 text-gray-900">Venues</h4>
//       <ul className="space-y-2 text-gray-700">
//         <li>Chennai</li>
//         <li>Mumbai</li>
//         <li>Dubai</li>
//         <li>Delhi</li>
//         <li>Madurai</li>
//         <li>Kanniyakumari</li>
//       </ul>
//     </div>
    

//     {/* ===== Suppliers ===== */}
//     <div>
//       <h4 className="font-bold mb-3 text-gray-900">Suppliers</h4>
//       <ul className="space-y-2 text-gray-700">
//         <li>Photographers</li>
//         <li>Decorators</li>
//         <li>Venues Planner</li>
//         <li>Choreographers</li>
//         <li>Designers</li>
//         <li>Makeup Artists</li>
//       </ul>
//     </div>

//     {/* ===== Right Column (Newsletter) ===== */}
//     <div>
//       <h4 className="font-bold mb-3 text-gray-900">Quick Links</h4>
//       <ul className="space-y-2 text-gray-700 mb-6">
//         <li>About Us</li>
//         <li>Careers</li>
//         <li>Contact Us</li>
//         <li>Privacy Policy</li>
//         <li>Terms & Conditions</li>
//       </ul>

//       <h4 className="font-bold mb-3 text-gray-900">Newsletter</h4>
//       <p className="text-sm text-gray-600 mb-3">
//         Subscribe To Get Latest Media Updates
//       </p>
//       <button className="border border-gray-500 px-5 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
//         Live Chat
//       </button>
//     </div>
//   </div>

//   {/* ===== Bottom Line ===== */}
//   <div className="text-center mt-10 text-sm text-gray-500">
//     Made with love by{" "}
//     <a href="#" className="underline text-gray-700 hover:text-pink-500">
//       thecreation.design
//     </a>
//   </div>
// </footer>
  
//     </main>
//   );
// }














































import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

// Assets
import candlelight from "../assets/candlelight.png";
import beachwed from "../assets/beachwed.png";
import sunbeach from "../assets/sunbeach.png";
import chruchmak from "../assets/chruchmak.png";
import celebrant from "../assets/celebrant.png";
import makeup from "../assets/makeup.png";
import whitechair from "../assets/whitechair.png";
import flowerdecor from "../assets/flowerdecor.png";
import homam from "../assets/homam.png";
import specs from "../assets/specs.png";
import kssweds from "../assets/kssweds.png";
import home1 from "../assets/home1.png";
import home2 from "../assets/home2.png";
import home4 from "../assets/home4.png";
import home5 from "../assets/home5.png";
import twohands1 from "../assets/twohands1.png";
import chruchjoy from "../assets/chruchjoy.png";
import logo from "../assets/logo.png";

export default function Home() {
  const navigate = useNavigate();

  const [showCategory, setShowCategory] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Select Category");
  const [selectedLocation, setSelectedLocation] = useState("Select Location");

  const [categoryPage] = useState(1);
  const [venuePage] = useState(1);

  const categoriesList = [
    "Decorators",
    "Venue Planners",
    "Choreographers",
    "Makeup Artist",
    "Bar Services",
    "Designers",
    "Celebrant",
    "Honeymoon",
    "Photographer",
    "Videographer",
  ];

  const locations = [
    "Chennai",
    "Mumbai",
    "Madurai",
    "Delhi",
    "Dubai",
    "Kanniyakumari",
    "Tirunelveli",
    "Bangalore",
    "Thiruvananthapuram",
    "Kochi",
  ];

  const categories = [
    { name: "DESTINATION WEDDINGS", image: beachwed },
    { name: "HONEYMOON & TRAVEL WEDDING", image: sunbeach },
    { name: "VIDEOGRAPHERS WEDDING", image: chruchmak },
    { name: "CELEBRANT", image: celebrant },
    { name: "MAKEUP ARTIST", image: makeup },
    { name: "WHITE CHAIRS DECOR", image: whitechair },
    { name: "FLOWER DECOR", image: flowerdecor },
  ];

  const venues = [...categories];

  const featuredVideos = [
    { name: "Wedding Video", image: specs },
    { name: "Video", image: kssweds },
    { name: "Video", image: home1 },
    { name: "Video", image: home2 },
    { name: "Video", image: home4 },
    { name: "Video", image: home5 },
    { name: "Video", image: twohands1 },
    { name: "Video", image: chruchjoy },
  ];

  const itemsPerPage = 4;
  const visibleCategories = categories.slice(0, itemsPerPage);
  const visibleVenues = venues.slice(0, itemsPerPage);

  return (
    <main className="w-full overflow-x-hidden bg-white">
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative w-full h-[600px] bg-cover bg-center flex flex-col justify-center items-center text-center"
        style={{ backgroundImage: `url(${candlelight})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <h1 className="relative text-white text-4xl md:text-5xl font-extrabold mb-10 z-10">
          Your Wedding, Your Way
        </h1>

        {/* Dropdowns */}
        <div className="relative flex flex-col md:flex-row gap-4 z-10">
          {/* Category Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowCategory(!showCategory);
                setShowLocation(false);
              }}
              className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
            >
              {selectedCategory}
              <span className="text-gray-500 text-xl">▼</span>
            </button>

            {showCategory && (
              <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
                {categoriesList.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedCategory(item);
                      setShowCategory(false);
                    }}
                    className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Location Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowLocation(!showLocation);
                setShowCategory(false);
              }}
              className="bg-white text-gray-600 px-5 py-3 w-[260px] rounded-md shadow-md flex justify-between items-center text-[16px] font-medium"
            >
              {selectedLocation}
              <span className="text-gray-500 text-xl">▼</span>
            </button>

            {showLocation && (
              <ul className="absolute left-0 top-[105%] bg-white w-full rounded-md shadow-md border border-gray-200 text-left py-2 max-h-[260px] overflow-y-auto z-20">
                {locations.map((item, index) => (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedLocation(item);
                      setShowLocation(false);
                    }}
                    className="px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Search Button */}
          <button className="bg-gray-300 hover:bg-gray-400 text-white font-semibold px-10 py-3 rounded-md text-[16px] shadow-md transition-all duration-200">
            Search
          </button>
        </div>
      </section>

      {/* ================= BROWSE BY CATEGORY ================= */}
      <section className="py-14 px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Browse By Category
          </h2>
          <button
            onClick={() => navigate("/suppliers")}
            className="text-gray-600 hover:underline text-sm font-medium"
          >
            View All (10)
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {visibleCategories.map((item, index) => (
            <div key={index} className="text-center group">
              <div className="overflow-hidden rounded-md shadow-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
                />
              </div>
              <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= POPULAR VENUE ================= */}
      <section className="py-14 px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Popular Venue
          </h2>
          <button
            onClick={() => navigate("/venue")}
            className="text-gray-600 hover:underline text-sm font-medium"
          >
            View All (1000)
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {visibleVenues.map((item, index) => (
            <div key={index} className="text-center group">
              <div className="overflow-hidden rounded-md shadow-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-[200px] object-cover rounded-md transform group-hover:scale-105 transition duration-300"
                />
              </div>
              <p className="mt-3 font-semibold text-[15px] uppercase text-gray-800">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= AFTER POPULAR VENUE ================= */}
      <section className="flex flex-col md:flex-row items-center justify-start bg-gray-50 border border-gray-400 px-8 py-10 mx-8 my-12">
        <img
          src={homam}
          alt="Homam Ceremony"
          className="w-full md:w-[350px] rounded-sm object-cover shadow-sm"
        />
        <div className="md:ml-12 mt-8 md:mt-0 text-center md:text-left">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            Yours Dreams, Our Dreams...
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
            The "best" wedding photography style is subjective and depends on
            the couple's preferences.
          </p>
          <div className="mt-10">
            <button
              onClick={() => navigate("/suppliers")}
              className="bg-gray-300 hover:bg-gray-400 text-black font-semibold text-lg px-16 py-3 transition"
            >
              View
            </button>
          </div>
        </div>
      </section>

      {/* ================= FEATURED VIDEOS ================= */}
      <section className="py-14 px-10 bg-white">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Featured Videos
          </h2>
          <button
            onClick={() => navigate("/venue")}
            className="text-gray-800 hover:underline text-sm font-medium"
          >
            View All (50)
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {featuredVideos.map((item, index) => (
            <div
              key={index}
              className="border border-gray-300 rounded-md overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[220px] object-cover"
              />
              <p className="text-center text-[16px] font-medium text-gray-900 py-3">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= REVIEWS SECTION ================= */}
      <section className="py-20 bg-white">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-12">
          Reviews
        </h2>

        <div className="flex flex-col items-center relative">
          <div className="relative bg-gray-100 shadow-md rounded-2xl p-8 max-w-2xl text-center">
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
              <img
                src="https://i.pravatar.cc/100?img=1"
                alt="Celin"
                className="w-16 h-16 rounded-full border-4 border-white shadow-md"
              />
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mt-8">Celin</h3>
            <p className="text-gray-700 mt-3">
              Aihole is one of the least explored architectural treasures in
              Karnataka, offering a wedding experience like no other amidst
              ancient temples and carvings.
            </p>

            <div className="absolute -left-10 top-1/2 transform -translate-y-1/2">
              <button className="bg-black text-white rounded-full p-2">
                ‹
              </button>
            </div>
            <div className="absolute -right-10 top-1/2 transform -translate-y-1/2">
              <button className="bg-black text-white rounded-full p-2">
                ›
              </button>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
            <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
            <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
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
