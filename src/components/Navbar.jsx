// import React, { useState, useEffect } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { assets } from "../assets/assets";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const navItems = [
//     { path: "/", name: "Home" },
//     { path: "/about", name: "About Us" },
//     { path: "/testimonials", name: "Testimonials" },
//     { path: "/services", name: "Services" },
//     { path: "/branches", name: "Branches" },
//     { path: "/branch", name: "Our Branch Videos" },
//     { path: "/register", name: "Registration Form" },
//     { path: "/contact", name: "Contact Us" },
//   ];
//   return (
//     <header className="bg-white shadow-md relative z-50">
//       <div className="flex justify-between items-center px-6 py-4">
//         {/* Logo */}
//         <Link to="/" className="flex items-center gap-2">
//           <img src="/logo.png" alt="MRM PG" className="h-10 w-10" />
//           <span className="font-bold text-lg">MRM PG</span>
//         </Link>
//         <div className={`${menuOpen?'flex':'flex items-center justify-center gap-50'}`}>
//           <div className="flex items-center gap-4">
//               <div className="hidden sm:flex gap-3 text-primary text-xl ">
//                 <img src={assets.whatsapp} alt="whatsapp" className="h-8 w-8" />
//                 <img src={assets.facebook} alt="facebook" className="h-8 w-8" />
//                 <img src={assets.linkedin} alt="linkedin" className="h-8 w-8" />
//               </div>
//               <Link
//                 to="/register"
//                 className={`${menuOpen?'hidden':'bg-primary text-white px-4 py-2 rounded-full hover:bg-primary/90 transition hidden sm:block'}`}
//               >
//                 Register
//               </Link>
//             </div>
//         {/* Mobile Menu Button */}
//         <img src={assets.menu} onClick={()=>setMenuOpen(true)} className="w-20" alt="" />
//         </div>
             
//       </div>

//       {/* Mobile Slide Menu */}
      
//         <div className={`${menuOpen?'w-full bg-amber-400 sm:w-1/4  h-screen absolute right-0 top-0':'hidden'}`}>
//           <div className="flex items-center gap-4 mt-4 ml-3 cursor-pointer" onClick={()=>setMenuOpen(false)}>
//             <img src={assets.back} className="rotate-180 w-6 h-10" alt="" />
//             <h1>Back</h1>
//           </div>
//             <ul className="flex flex-col items-center gap-5 py-5 mt-10 flex-grow">
//               {navItems.map((item) => (
//                 <li key={item.path}>
//                   <NavLink
//                     to={item.path}
//                     onClick={() => setMenuOpen(false)}
//                     className="block w-40 sm:60 bg-gradient-to-r from-primary to-primary/80 text-white font-semibold px-6 py-2 rounded-full text-center hover:scale-105 transition-transform"
//                   >
//                     {item.name}
//                   </NavLink>
//                 </li>
//               ))}
//             </ul>
//         </div>
    
//     </header>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { path: "/", name: "Home" },
    { path: "/about", name: "About" },
    { path: "/testimonials", name: "Testimonials" },
    { path: "/services", name: "Services" },
    { path: "/branches", name: "Branches" },
    { path: "/branch-video", name: "Our Branch Videos" },
    { path: "/register", name: "Registration" },
    { path: "/contact", name: "Contact" },
  ];
const filter=navItems.filter(item=>item.name!=='Registration');
  return (
    <header className="bg-white shadow-md relative z-50">
      <div className="flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="MRM PG" className="h-10 w-10" />
          <span className="font-bold text-lg">MRM PG</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4">
          {filter.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className="text-gray-700 hover:text-primary font-medium transition"
            >
              {item.name}
            </NavLink>
          ))}

          {/* Social Icons */}
          <div className="flex gap-3 text-primary text-xl">
            <img src={assets.whatsapp} alt="whatsapp" className="h-8 w-8" />
            <img src={assets.facebook} alt="facebook" className="h-8 w-8" />
            <img src={assets.linkedin} alt="linkedin" className="h-8 w-8" />
          </div>

          {/* Register Button */}
          <Link
            to="/register"
            className="bg-primary text-white px-4 py-2 rounded-full hover:bg-primary/90 transition"
          >
            Register
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <img
          src={assets.menu}
          onClick={() => setMenuOpen(true)}
          className="w-8 h-8 cursor-pointer lg:hidden"
          alt="Menu"
        />
      </div>

      {/* Mobile Slide Menu (Only Small Screens) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">

          {/* Slide-in Menu */}
          <div className="relative bg-white w-3/4 md:w-1/2 h-full shadow-lg rounded-l-xl overflow-y-auto transition-transform duration-300">
            {/* Back Button */}
            <div
              className="flex items-center gap-4 mt-4 ml-3 cursor-pointer"
              onClick={() => setMenuOpen(false)}
            >
              <img src={assets.back} className="rotate-180 w-6 h-6" alt="Back" />
              <h1 className="font-medium">Back</h1>
            </div>

            {/* Menu Items */}
            <ul className="flex flex-col items-center gap-5 py-5 mt-6">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className="block w-48 bg-gradient-to-r from-primary to-primary/80 text-white font-semibold px-6 py-2 rounded-full text-center hover:scale-105 transition-transform"
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
