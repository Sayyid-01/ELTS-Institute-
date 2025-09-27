import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const navlinks = ["Home", "About", "Courses", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // mobile menu state

  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-gradient-to-br from-slate-800 to-slate-900 fixed w-full top-0 z-10 px-8">
      <div className="text-2xl font-bold text-white">IELTSPro</div>

      <ul className="hidden md:flex gap-6 text-white">
        {navlinks.map((link, index) => (
          <li key={index}>
            <NavLink
              to={`/${link.toLowerCase()}`}
              className={({ isActive }) =>
                isActive ? "text-blue-600 font-semibold" : "hover:text-blue-500"
              }
            >
              {link}
            </NavLink>
          </li>
        ))}
      </ul>
      <button
        className="md:hidden text-white text-3xl"
        aria-label="Toggle Menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {isOpen && (
        <ul className="absolute top-full left-0 w-full bg-slate-800 md:hidden flex flex-col gap-4 p-4 text-white">
          {navlinks.map((link, index) => (
            <li key={index}>
              <NavLink
                to={`/${link.toLowerCase()}`}
                className={({ isActive }) =>
                  isActive ? "text-blue-600 font-semibold" : "hover:text-blue-500"
                }
                onClick={() => setIsOpen(false)} 
              >
                {link}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
