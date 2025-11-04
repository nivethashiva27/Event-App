// // // // import React from "react";
// // // // import crackerlight from "../assets/crackerlight.png"; // ✅ your background image

// // // // export default function Suppliers() {
// // // //   return (
// // // //     <main className="bg-white">
// // // //       {/* ===== HERO SECTION ===== */}
// // // //       <section
// // // //         className="relative h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
// // // //         style={{
// // // //           backgroundImage: `url(${crackerlight})`,
// // // //         }}
// // // //       >
// // // //         {/* Dark overlay for better text contrast */}
// // // //         <div className="absolute inset-0 bg-black/30"></div>

// // // //         {/* Centered Heading */}
// // // //         <h1 className="relative text-5xl font-bold text-center">
// // // //           Our Suppliers
// // // //         </h1>
// // // //       </section>
// // // //     </main>
// // // //   );
// // // // }
// // // import React from "react";
// // // import crackerlight from "../assets/crackerlight.png"; // Hero background

// // // // Supplier category images
// // // import video from "../assets/video.png";
// // // import decor from "../assets/decor.png";
// // // import girlplanner from "../assets/girlplanner.png";
// // // import dance from "../assets/dance.png";
// // // import makeover from "../assets/makeover.png";
// // // import service from "../assets/service.png";
// // // import designer from "../assets/designer.png";

// // // export default function Suppliers() {
// // //   const suppliers = [
// // //     { name: "PHOTOGRAPHER / VIDEOGRAPHER", img: video },
// // //     { name: "DECORATORS", img: decor },
// // //     { name: "VENUE PLANNERS", img: girlplanner },
// // //     { name: "CHOREOGRAPHERS", img: dance },
// // //     { name: "MAKEUP ARTIST", img: makeover },
// // //     { name: "BAR SERVICES", img: service },
// // //     { name: "DESIGNERS", img: designer },
// // //   ];

// // //   return (
// // //     <main className="bg-white">
// // //       {/* ===== HERO SECTION ===== */}
// // //       <section
// // //         className="relative h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
// // //         style={{
// // //           backgroundImage: `url(${crackerlight})`,
// // //         }}
// // //       >
// // //         <div className="absolute inset-0 bg-black/30"></div>
// // //         <h1 className="relative text-5xl font-bold text-center">
// // //           Our Suppliers
// // //         </h1>
// // //       </section>

// // //       {/* ===== SUPPLIER CATEGORIES ===== */}
// // //       <section className="max-w-6xl mx-auto px-6 py-16">
// // //         <h2 className="text-2xl font-semibold mb-10 text-center md:text-left">
// // //           Suppliers Categories
// // //         </h2>

// // //         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-10 justify-items-center">
// // //           {suppliers.map((supplier, index) => (
// // //             <div key={index} className="text-center">
// // //               <img
// // //                 src={supplier.img}
// // //                 alt={supplier.name}
// // //                 className="w-36 h-36 object-cover rounded-full mx-auto mb-4 shadow-md hover:scale-105 transition-transform duration-300"
// // //               />
// // //               <p className="text-black font-semibold text-sm tracking-wide uppercase">
// // //                 {supplier.name}
// // //               </p>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>
// // //     </main>
// // //   );
// // // }
// // import React from "react";
// // import crackerlight from "../assets/crackerlight.png";

// // // ===== Supplier Category Images =====
// // import video from "../assets/video.png";
// // import decor from "../assets/decor.png";
// // import girlplanner from "../assets/girlplanner.png";
// // import dance from "../assets/dance.png";
// // import makeover from "../assets/makeover.png";
// // import service from "../assets/service.png";
// // import designer from "../assets/designer.png";

// // // ===== Photographer Section Images =====
// // import pic1 from "../assets/pic1.png";
// // import pic2 from "../assets/pic2.png";
// // import pic3 from "../assets/pic3.png";
// // import pic4 from "../assets/pic4.png";

// // export default function Suppliers() {
// //   const suppliers = [
// //     { name: "PHOTOGRAPHER / VIDEOGRAPHER", img: video },
// //     { name: "DECORATORS", img: decor },
// //     { name: "VENUE PLANNERS", img: girlplanner },
// //     { name: "CHOREOGRAPHERS", img: dance },
// //     { name: "MAKEUP ARTIST", img: makeover },
// //     { name: "BAR SERVICES", img: service },
// //     { name: "DESIGNERS", img: designer },
// //   ];

// //   const photographers = [
// //     { name: "UIO Viedos", location: "Chennai", img: pic1 },
// //     { name: "QWE Viedos", location: "Chennai", img: pic2 },
// //     { name: "XYZ Viedos", location: "Chennai", img: pic3 },
// //     { name: "ABC Viedos", location: "Chennai", img: pic4 },
// //   ];

// //   return (
// //     <main className="bg-white">
// //       {/* ===== HERO SECTION ===== */}
// //       <section
// //         className="relative h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
// //         style={{
// //           backgroundImage: `url(${crackerlight})`,
// //         }}
// //       >
// //         <div className="absolute inset-0 bg-black/30"></div>
// //         <h1 className="relative text-5xl font-bold text-center">
// //           Our Suppliers
// //         </h1>
// //       </section>

// //       {/* ===== SUPPLIERS CATEGORIES ===== */}
// //       <section className="max-w-6xl mx-auto px-6 py-16">
// //         <h2 className="text-2xl font-semibold mb-10 text-center md:text-left">
// //           Suppliers Categories
// //         </h2>

// //         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-10 justify-items-center">
// //           {suppliers.map((supplier, index) => (
// //             <div key={index} className="text-center">
// //               <img
// //                 src={supplier.img}
// //                 alt={supplier.name}
// //                 className="w-36 h-36 object-cover rounded-full mx-auto mb-4 shadow-md hover:scale-105 transition-transform duration-300"
// //               />
// //               <p className="text-black font-semibold text-sm tracking-wide uppercase">
// //                 {supplier.name}
// //               </p>
// //             </div>
// //           ))}
// //         </div>
// //       </section>

// //       {/* ===== POPULAR PHOTOGRAPHERS / VIDEOGRAPHERS ===== */}
// //       <section className="max-w-6xl mx-auto px-6 py-10">
// //         <div className="flex justify-between items-center mb-6">
// //           <h2 className="text-2xl font-semibold">
// //             Popular Photographers / Videographers
// //           </h2>
// //           <a href="#" className="text-gray-600 hover:underline">
// //             View All (22)
// //           </a>
// //         </div>

// //         {/* Photographer Cards */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// //           {photographers.map((person, index) => (
// //             <div
// //               key={index}
// //               className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
// //             >
// //               <img
// //                 src={person.img}
// //                 alt={person.name}
// //                 className="w-full h-56 object-cover rounded-t-lg"
// //               />
// //               <div className="p-4">
// //                 <h3 className="font-semibold text-lg text-gray-900">
// //                   {person.name}
// //                 </h3>
// //                 <p className="font-bold text-black">{person.location}</p>
// //                 <p className="text-black mt-1">
// //                   ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
// //                 </p>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Pagination */}
// //         <div className="flex justify-center items-center space-x-2 mt-8">
// //           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
// //             «
// //           </button>
// //           <button className="px-3 py-1 border rounded bg-gray-200 text-gray-800">
// //             1
// //           </button>
// //           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
// //             2
// //           </button>
// //           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
// //             3
// //           </button>
// //           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
// //             »
// //           </button>
// //         </div>
// //       </section>



// // {/* ===== TRENDING DESIGNERS SECTION ===== */}
// // <section className="max-w-6xl mx-auto px-6 py-10">
// //   <div className="flex justify-between items-center mb-6">
// //     <h2 className="text-2xl font-semibold">Trending Designers</h2>
// //     <a href="#" className="text-gray-600 hover:underline">
// //       View All (22)
// //     </a>
// //   </div>

// //   {/* Designers Grid */}
// //   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// //     {/* Designer 1 */}
// //     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
// //       <img
// //         src={require("../assets/Rectangle 6.png")}
// //         alt="RTY Designers"
// //         className="w-full h-56 object-cover rounded-t-lg"
// //       />
// //       <div className="p-4">
// //         <h3 className="font-semibold text-lg text-gray-900">
// //           RTY Designers
// //         </h3>
// //         <p className="font-bold text-black">Chennai</p>
// //         <p className="text-black mt-1">
// //           ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
// //         </p>
// //       </div>
// //     </div>

// //     {/* Designer 2 */}
// //     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
// //       <img
// //         src={require("../assets/Rectangle 6-1.png")}
// //         alt="WER Designers"
// //         className="w-full h-56 object-cover rounded-t-lg"
// //       />
// //       <div className="p-4">
// //         <h3 className="font-semibold text-lg text-gray-900">
// //           WER Designers
// //         </h3>
// //         <p className="font-bold text-black">Chennai</p>
// //         <p className="text-black mt-1">
// //           ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
// //         </p>
// //       </div>
// //     </div>

// //     {/* Designer 3 */}
// //     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
// //       <img
// //         src={require("../assets/Rectangle 6-2.png")}
// //         alt="SDF Designers"
// //         className="w-full h-56 object-cover rounded-t-lg"
// //       />
// //       <div className="p-4">
// //         <h3 className="font-semibold text-lg text-gray-900">
// //           SDF Designers
// //         </h3>
// //         <p className="font-bold text-black">Chennai</p>
// //         <p className="text-black mt-1">
// //           ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
// //         </p>
// //       </div>
// //     </div>

// //     {/* Designer 4 */}
// //     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
// //       <img
// //         src={require("../assets/Rectangle 6-3.png")}
// //         alt="ASV Designers"
// //         className="w-full h-56 object-cover rounded-t-lg"
// //       />
// //       <div className="p-4">
// //         <h3 className="font-semibold text-lg text-gray-900">
// //           ASV Designers
// //         </h3>
// //         <p className="font-bold text-black">Chennai</p>
// //         <p className="text-black mt-1">
// //           ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
// //         </p>
// //       </div>
// //     </div>
// //   </div>

// //   {/* Pagination */}
// //   <div className="flex justify-center items-center space-x-2 mt-8">
// //     <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
// //       «
// //     </button>
// //     <button className="px-3 py-1 border rounded bg-gray-200 text-gray-800">
// //       1
// //     </button>
// //     <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
// //       2
// //     </button>
// //     <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
// //       3
// //     </button>
// //     <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
// //       »
// //     </button>
// //   </div>
// // </section>





// //     </main>
// //   );
// // }














// import React from "react";
// import crackerlight from "../assets/crackerlight.png";

// // ===== Supplier Category Images =====
// import video from "../assets/video.png";
// import decor from "../assets/decor.png";
// import girlplanner from "../assets/girlplanner.png";
// import dance from "../assets/dance.png";
// import makeover from "../assets/makeover.png";
// import service from "../assets/service.png";
// import designer from "../assets/designer.png";

// // ===== Photographer Section Images =====
// import pic1 from "../assets/pic1.png";
// import pic2 from "../assets/pic2.png";
// import pic3 from "../assets/pic3.png";
// import pic4 from "../assets/pic4.png";

// // ===== Designer Section Images =====
// import rectangle6 from "../assets/Rectangle 6.png";
// import rectangle61 from "../assets/Rectangle 6-1.png";
// import rectangle62 from "../assets/Rectangle 6-2.png";
// import rectangle63 from "../assets/Rectangle 6-3.png";




// // ===== Choreographers Section Images =====
// import menwomen from "../assets/menwomen.png";
// import lrock from "../assets/lrock.png";
// import floatdance from "../assets/floatdance.png";
// import circle from "../assets/circle.png";

// import plantcheck from "../assets/plantcheck.png";
// import logo from "../assets/logo.png";

// export default function Suppliers() {
//   const suppliers = [
//     { name: "PHOTOGRAPHER / VIDEOGRAPHER", img: video },
//     { name: "DECORATORS", img: decor },
//     { name: "VENUE PLANNERS", img: girlplanner },
//     { name: "CHOREOGRAPHERS", img: dance },
//     { name: "MAKEUP ARTIST", img: makeover },
//     { name: "BAR SERVICES", img: service },
//     { name: "DESIGNERS", img: designer },
//   ];

//   const photographers = [
//     { name: "UIO Viedos", location: "Chennai", img: pic1 },
//     { name: "QWE Viedos", location: "Chennai", img: pic2 },
//     { name: "XYZ Viedos", location: "Chennai", img: pic3 },
//     { name: "ABC Viedos", location: "Chennai", img: pic4 },
//   ];

//   const designers = [
//     { name: "RTY Designers", location: "Chennai", img: rectangle6 },
//     { name: "WER Designers", location: "Chennai", img: rectangle61 },
//     { name: "SDF Designers", location: "Chennai", img: rectangle62 },
//     { name: "ASV Designers", location: "Chennai", img: rectangle63 },
//   ];

//   return (
//     <main className="bg-white">
//       {/* ===== HERO SECTION ===== */}
//       <section
//         className="relative h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
//         style={{
//           backgroundImage: `url(${crackerlight})`,
//         }}
//       >
//         <div className="absolute inset-0 bg-black/30"></div>
//         <h1 className="relative text-5xl font-bold text-center">
//           Our Suppliers
//         </h1>
//       </section>

//       {/* ===== SUPPLIERS CATEGORIES ===== */}
//       <section className="max-w-6xl mx-auto px-6 py-16">
//         <h2 className="text-2xl font-semibold mb-10 text-center md:text-left">
//           Suppliers Categories
//         </h2>

//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-10 justify-items-center">
//           {suppliers.map((supplier, index) => (
//             <div key={index} className="text-center">
//               <img
//                 src={supplier.img}
//                 alt={supplier.name}
//                 className="w-36 h-36 object-cover rounded-full mx-auto mb-4 shadow-md hover:scale-105 transition-transform duration-300"
//               />
//               <p className="text-black font-semibold text-sm tracking-wide uppercase">
//                 {supplier.name}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ===== POPULAR PHOTOGRAPHERS / VIDEOGRAPHERS ===== */}
//       <section className="max-w-6xl mx-auto px-6 py-10">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-semibold">
//             Popular Photographers / Videographers
//           </h2>
//           <a href="#" className="text-gray-600 hover:underline">
//             View All (22)
//           </a>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {photographers.map((person, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
//             >
//               <img
//                 src={person.img}
//                 alt={person.name}
//                 className="w-full h-56 object-cover rounded-t-lg"
//               />
//               <div className="p-4">
//                 <h3 className="font-semibold text-lg text-gray-900">
//                   {person.name}
//                 </h3>
//                 <p className="font-bold text-black">{person.location}</p>
//                 <p className="text-black mt-1">
//                   ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Pagination */}
//         <div className="flex justify-center items-center space-x-2 mt-8">
//           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//             «
//           </button>
//           <button className="px-3 py-1 border rounded bg-gray-200 text-gray-800">
//             1
//           </button>
//           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//             2
//           </button>
//           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//             3
//           </button>
//           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//             »
//           </button>
//         </div>
//       </section>

//       {/* ===== TRENDING DESIGNERS SECTION ===== */}
//       <section className="max-w-6xl mx-auto px-6 py-10">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-semibold">Trending Designers</h2>
//           <a href="#" className="text-gray-600 hover:underline">
//             View All (22)
//           </a>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {designers.map((designer, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
//             >
//               <img
//                 src={designer.img}
//                 alt={designer.name}
//                 className="w-full h-56 object-cover rounded-t-lg"
//               />
//               <div className="p-4">
//                 <h3 className="font-semibold text-lg text-gray-900">
//                   {designer.name}
//                 </h3>
//                 <p className="font-bold text-black">{designer.location}</p>
//                 <p className="text-black mt-1">
//                   ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Pagination */}
//         <div className="flex justify-center items-center space-x-2 mt-8">
//           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//             «
//           </button>
//           <button className="px-3 py-1 border rounded bg-gray-200 text-gray-800">
//             1
//           </button>
//           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//             2
//           </button>
//           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//             3
//           </button>
//           <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//             »
//           </button>
//         </div>
//       </section>


//       {/* ===== TRENDING CHOREOGRAPHERS SECTION ===== */}
// <section className="max-w-6xl mx-auto px-6 py-10">
//   <div className="flex justify-between items-center mb-6">
//     <h2 className="text-2xl font-semibold">Trending Choreographers</h2>
//     <a href="#" className="text-gray-600 hover:underline">
//       View All (22)
//     </a>
//   </div>

//   {/* Choreographers Grid */}
//   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//     {/* Choreographer 1 */}
//     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
//       <img
//         src={menwomen}
//         alt="MNO Dansers"
//         className="w-full h-56 object-cover rounded-t-lg"
//       />
//       <div className="p-4">
//         <h3 className="font-semibold text-lg text-gray-900">MNO Dansers</h3>
//         <p className="font-bold text-black">Chennai</p>
//         <p className="text-black mt-1">
//           ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
//         </p>
//       </div>
//     </div>

//     {/* Choreographer 2 */}
//     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
//       <img
//         src={lrock}
//         alt="BHY Danser"
//         className="w-full h-56 object-cover rounded-t-lg"
//       />
//       <div className="p-4">
//         <h3 className="font-semibold text-lg text-gray-900">BHY Danser</h3>
//         <p className="font-bold text-black">Chennai</p>
//         <p className="text-black mt-1">
//           ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
//         </p>
//       </div>
//     </div>

//     {/* Choreographer 3 */}
//     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
//       <img
//         src={floatdance}
//         alt="WDR Danser"
//         className="w-full h-56 object-cover rounded-t-lg"
//       />
//       <div className="p-4">
//         <h3 className="font-semibold text-lg text-gray-900">WDR Danser</h3>
//         <p className="font-bold text-black">Chennai</p>
//         <p className="text-black mt-1">
//           ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
//         </p>
//       </div>
//     </div>

//     {/* Choreographer 4 */}
//     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
//       <img
//         src={circle}
//         alt="PQR Dansers"
//         className="w-full h-56 object-cover rounded-t-lg"
//       />
//       <div className="p-4">
//         <h3 className="font-semibold text-lg text-gray-900">PQR Dansers</h3>
//         <p className="font-bold text-black">Chennai</p>
//         <p className="text-black mt-1">
//           ★★★★★ <span className="text-gray-600 text-sm">(22)</span>
//         </p>
//       </div>
//     </div>
//   </div>

//   {/* Pagination */}
//   <div className="flex justify-center items-center space-x-2 mt-8">
//     <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//       «
//     </button>
//     <button className="px-3 py-1 border rounded bg-gray-200 text-gray-800">
//       1
//     </button>
//     <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//       2
//     </button>
//     <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//       3
//     </button>
//     <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">
//       »
//     </button>
//   </div>
// </section>
//   {/* ===== FEEDBACK SECTION ===== */}
// <section className="max-w-6xl mx-auto px-6 py-10 bg-gray-50 border border-gray-300 mt-10">
//   <div className="grid md:grid-cols-2 items-center gap-6">
//     {/* Left Image */}
//     <div className="flex justify-center">
//       <img
//         src={plantcheck}
//         alt="Feedback"
//         className="w-[300px] h-[300px] object-cover rounded-md shadow-md"
//       />
//     </div>

//     {/* Right Content */}
//     <div className="text-center md:text-left">
//       <h2 className="text-2xl font-bold text-gray-900 mb-3">
//         Your Dreams, Our Dreams...
//       </h2>
//       <p className="text-gray-700 mb-6 leading-relaxed text-lg">
//         We love to hear from our precious users. For any feedback or queries,
//         simply write in to...
//       </p>
//       <button className="bg-gray-300 text-black font-semibold px-8 py-2 rounded hover:bg-gray-400 transition">
//         View
//       </button>
//     </div>
//   </div>
// </section>

//       {/* ================= FOOTER ================= */}
//       <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6 md:px-10">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        
//         {/* ===== Logo & Social Media ===== */}
//         <div>
//           <img
//             src={logo}
//             alt="One Event Logo"
//             className="w-32 mb-4 mx-auto md:mx-0"
//           />
//           <h4 className="font-semibold text-gray-800 mb-3 text-center md:text-left">
//             Social Media
//           </h4>
//           <div className="flex justify-center md:justify-start gap-4 text-gray-700 text-xl">
//             <a href="#" className="hover:text-pink-500">
//               <FaFacebookF />
//             </a>
//             <a href="#" className="hover:text-pink-500">
//               <FaTwitter />
//             </a>
//             <a href="#" className="hover:text-pink-500">
//               <FaLinkedinIn />
//             </a>
//             <a href="#" className="hover:text-pink-500">
//               <FaInstagram />
//             </a>
//           </div>
//         </div>
//           {/* Venues */}
//           <div>
//             <h3 className="font-bold text-gray-800 mb-4">Venues</h3>
//             <ul className="space-y-2 text-gray-600 text-sm">
//               <li>Chennai</li>
//               <li>Mumbai</li>
//               <li>Dubai</li>
//               <li>Delhi</li>
//               <li>Madurai</li>
//               <li>KanniyaKumari</li>
//             </ul>
//           </div>

//           {/* Suppliers */}
//           <div>
//             <h3 className="font-bold text-gray-800 mb-4">Suppliers</h3>
//             <ul className="space-y-2 text-gray-600 text-sm">
//               <li>Photographers</li>
//               <li>Decorators</li>
//               <li>Venues Planner</li>
//               <li>Choreographers</li>
//               <li>Designers</li>
//               <li>Makeup Artists</li>
//             </ul>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="font-bold text-gray-800 mb-4">Quick Links</h3>
//             <ul className="space-y-2 text-gray-600 text-sm">
//               <li>About Us</li>
//               <li>Careers</li>
//               <li>Contact Us</li>
//               <li>Privacy Policy</li>
//               <li>Terms & Conditions</li>
//             </ul>
//           </div>

//           {/* Newsletter */}
//           <div>
//             <h3 className="font-bold text-gray-800 mb-4">Newsletter</h3>
//             <p className="text-gray-600 text-sm mb-4">
//               Subscribe To Get Latest Media Updates
//             </p>
//             <button className="px-5 py-2 border rounded-lg hover:bg-pink-600 hover:text-white transition">
//               Live Chat
//             </button>
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">
//           <p>
//             Made with love by{" "}
//             <a href="#" className="text-pink-600 hover:underline">
//               thecreation.design
//             </a>
//           </p>
//         </div>
//       </footer>
//     </main>
//   );
// }


























// src/pages/Suppliers.jsx
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

import crackerlight from "../assets/crackerlight.png";

// Supplier category images
import video from "../assets/video.png";
import decor from "../assets/decor.png";
import girlplanner from "../assets/girlplanner.png";
import dance from "../assets/dance.png";
import makeover from "../assets/makeover.png";
import service from "../assets/service.png";
import designer from "../assets/designer.png";

// Photographer section images
import pic1 from "../assets/pic1.png";
import pic2 from "../assets/pic2.png";
import pic3 from "../assets/pic3.png";
import pic4 from "../assets/pic4.png";

// Designer section images (note filenames with spaces are imported as variables)
import rectangle6 from "../assets/Rectangle 6.png";
import rectangle61 from "../assets/Rectangle 6-1.png";
import rectangle62 from "../assets/Rectangle 6-2.png";
import rectangle63 from "../assets/Rectangle 6-3.png";

// Choreographer images
import menwomen from "../assets/menwomen.png";
import lrock from "../assets/lrock.png";
import floatdance from "../assets/floatdance.png";
import circle from "../assets/circle.png";

// Feedback image & logo
import plantcheck from "../assets/plantcheck.png";
import logo from "../assets/logo.png";

export default function Suppliers() {
  const suppliers = [
    { name: "PHOTOGRAPHER / VIDEOGRAPHER", img: video },
    { name: "DECORATORS", img: decor },
    { name: "VENUE PLANNERS", img: girlplanner },
    { name: "CHOREOGRAPHERS", img: dance },
    { name: "MAKEUP ARTIST", img: makeover },
    { name: "BAR SERVICES", img: service },
    { name: "DESIGNERS", img: designer },
  ];

  const photographers = [
    { name: "UIO Viedos", location: "Chennai", img: pic1 },
    { name: "QWE Viedos", location: "Chennai", img: pic2 },
    { name: "XYZ Viedos", location: "Chennai", img: pic3 },
    { name: "ABC Viedos", location: "Chennai", img: pic4 },
  ];

  const designers = [
    { name: "RTY Designers", location: "Chennai", img: rectangle6 },
    { name: "WER Designers", location: "Chennai", img: rectangle61 },
    { name: "SDF Designers", location: "Chennai", img: rectangle62 },
    { name: "ASV Designers", location: "Chennai", img: rectangle63 },
  ];

  const choreographers = [
    { name: "MNO Dansers", location: "Chennai", img: menwomen },
    { name: "BHY Danser", location: "Chennai", img: lrock },
    { name: "WDR Danser", location: "Chennai", img: floatdance },
    { name: "PQR Dansers", location: "Chennai", img: circle },
  ];

  return (
    <main className="bg-white">
      {/* HERO */}
      <section
        className="relative h-[500px] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${crackerlight})` }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <h1 className="relative text-5xl font-bold text-center">Our Suppliers</h1>
      </section>

      {/* SUPPLIER CATEGORIES */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-10 text-center md:text-left">
          Suppliers Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 justify-items-center">
          {suppliers.map((s, i) => (
            <div key={i} className="text-center">
              <img
                src={s.img}
                alt={s.name}
                className="w-36 h-36 object-cover rounded-full mx-auto mb-4 shadow-md hover:scale-105 transition-transform duration-300"
              />
              <p className="text-black font-semibold text-sm tracking-wide uppercase">
                {s.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR PHOTOGRAPHERS / VIDEOGRAPHERS */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Popular Photographers / Videographers</h2>
          <a href="#" className="text-gray-600 hover:underline">View All (22)</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {photographers.map((p, i) => (
            <div key={i} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              <img src={p.img} alt={p.name} className="w-full h-56 object-cover rounded-t-lg" />
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900">{p.name}</h3>
                <p className="font-bold text-black">{p.location}</p>
                <p className="text-black mt-1">★★★★★ <span className="text-gray-600 text-sm">(22)</span></p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">«</button>
          <button className="px-3 py-1 border rounded bg-gray-200 text-gray-800">1</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">2</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">3</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">»</button>
        </div>
      </section>

      {/* TRENDING DESIGNERS */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Trending Designers</h2>
          <a href="#" className="text-gray-600 hover:underline">View All (22)</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {designers.map((d, i) => (
            <div key={i} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              <img src={d.img} alt={d.name} className="w-full h-56 object-cover rounded-t-lg" />
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900">{d.name}</h3>
                <p className="font-bold text-black">{d.location}</p>
                <p className="text-black mt-1">★★★★★ <span className="text-gray-600 text-sm">(22)</span></p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">«</button>
          <button className="px-3 py-1 border rounded bg-gray-200 text-gray-800">1</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">2</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">3</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">»</button>
        </div>
      </section>

      {/* TRENDING CHOREOGRAPHERS */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Trending Choreographers</h2>
          <a href="#" className="text-gray-600 hover:underline">View All (22)</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {choreographers.map((c, i) => (
            <div key={i} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              <img src={c.img} alt={c.name} className="w-full h-56 object-cover rounded-t-lg" />
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900">{c.name}</h3>
                <p className="font-bold text-black">{c.location}</p>
                <p className="text-black mt-1">★★★★★ <span className="text-gray-600 text-sm">(22)</span></p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">«</button>
          <button className="px-3 py-1 border rounded bg-gray-200 text-gray-800">1</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">2</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">3</button>
          <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-100">»</button>
        </div>
      </section>

      {/* FEEDBACK / CTA */}
      <section className="max-w-6xl mx-auto px-6 py-10 bg-gray-50 border border-gray-300 mt-10">
        <div className="grid md:grid-cols-2 items-center gap-6">
          <div className="flex justify-center">
            <img src={plantcheck} alt="Feedback" className="w-[300px] h-[300px] object-cover rounded-md shadow-md" />
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Your Dreams, Our Dreams...</h2>
            <p className="text-gray-700 mb-6 leading-relaxed text-lg">
              We love to hear from our precious users. For any feedback or queries, simply write in to...
            </p>
            <button className="bg-gray-300 text-black font-semibold px-8 py-2 rounded hover:bg-gray-400 transition">View</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-200 py-12 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Logo & Social */}
          <div>
            <img src={logo} alt="One Event Logo" className="w-32 mb-4 mx-auto md:mx-0" />
            <h4 className="font-semibold text-gray-800 mb-3 text-center md:text-left">Social Media</h4>
            <div className="flex justify-center md:justify-start gap-4 text-gray-700 text-xl">
              <a href="#" className="hover:text-pink-500"><FaFacebookF /></a>
              <a href="#" className="hover:text-pink-500"><FaTwitter /></a>
              <a href="#" className="hover:text-pink-500"><FaLinkedinIn /></a>
              <a href="#" className="hover:text-pink-500"><FaInstagram /></a>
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
            <p className="text-gray-600 text-sm mb-4">Subscribe To Get Latest Media Updates</p>
            <button className="px-5 py-2 border rounded-lg hover:bg-pink-600 hover:text-white transition">Live Chat</button>
          </div>
        </div>

        <div className="border-t mt-10 pt-6 text-center text-gray-500 text-sm">
          <p>Made with love by <a href="#" className="text-pink-600 hover:underline">thecreation.design</a></p>
        </div>
      </footer>
    </main>
  );
}
