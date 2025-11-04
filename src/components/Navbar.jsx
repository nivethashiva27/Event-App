// import React from "react";
// import { NavLink } from "react-router-dom";
// import logo from "../assets/Logo.png"; // Make sure your Logo.png is inside src/assets/

// export default function Navbar() {
//   const links = [
//     { to: "/", label: "Home" },
//     { to: "/venue", label: "Venue" },
//     { to: "/suppliers", label: "Suppliers" },
//     { to: "/media", label: "Media" },
//     { to: "/about", label: "About" },
//     { to: "/contact", label: "Contact Us" },
//     { to: "/login", label: "Login" },
//     { to: "/signup", label: "Sign Up" },
//   ];

//   return (
//     <nav className="w-full bg-white border-b shadow-sm">
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
//         {/* ===== LEFT: LOGO ===== */}
//         <div className="flex items-center space-x-2">
//           <img
//             src={logo}
//             alt="One Event Logo"
//             className="w-[120px] h-auto object-contain"
//           />
//         </div>

//         {/* ===== CENTER: NAV LINKS ===== */}
//         <div className="flex items-center space-x-10 text-[15px] font-medium text-gray-700">
//           {links.map((link) => (
//             <NavLink
//               key={link.to}
//               to={link.to}
//               end={link.to === "/"}
//               className={({ isActive }) =>
//                 `relative pb-1 transition-all duration-200 hover:text-black ${
//                   isActive ? "font-semibold text-black" : ""
//                 }`
//               }
//             >
//               {({ isActive }) => (
//                 <>
//                   {link.label}
//                   <span
//                     className={`absolute left-0 bottom-0 h-[2px] bg-black transition-all duration-300 ${
//                       isActive ? "w-full" : "w-0 group-hover:w-full"
//                     }`}
//                   ></span>
//                 </>
//               )}
//             </NavLink>
//           ))}
//         </div>
//       </div>
//     </nav>
//   );
// }





import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/Logo.png"; // Make sure your Logo.png is inside src/assets/

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/venue", label: "Venue" },
    { to: "/suppliers", label: "Suppliers" },
    { to: "/media", label: "Media" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact Us" },
    { to: "/login", label: "Login" },
    { to: "/signup", label: "Sign Up" },
  ];

  return (
    <nav className="w-full bg-white border-b shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* ===== LEFT: LOGO ===== */}
        <div className="flex items-center space-x-2">
          <img
            src={logo}
            alt="One Event Logo"
            className="w-[160px] sm:w-[180px] md:w-[200px] h-auto object-contain cursor-pointer transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* ===== RIGHT: TOGGLE BUTTON (MOBILE) ===== */}
        <button
          className="md:hidden block text-gray-800 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>

        {/* ===== CENTER: NAV LINKS ===== */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } md:flex items-center md:space-x-10 space-y-4 md:space-y-0 absolute md:static top-[72px] left-0 w-full md:w-auto bg-white md:bg-transparent text-center md:text-left py-4 md:py-0 border-t md:border-none`}
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative block px-3 py-1 text-[17px] md:text-[18px] font-medium transition-all duration-200 transform ${
                  isActive
                    ? "font-semibold text-black"
                    : "text-gray-700 hover:text-black hover:scale-105"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[2px] bg-black transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 hover:w-full"
                    }`}
                  ></span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
