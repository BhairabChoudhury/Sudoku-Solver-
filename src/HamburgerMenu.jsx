
 import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
 
export default function DesktopHamburger() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative p-3 bg-gray-400">
      {/* Hamburger Button (only visible on desktop) */}
      <button
        className="text-3xl cursor-pointer lg:block hidden"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* Dropdown Menu */}
      {open && (
        <nav className="absolute top-14 left-0 bg-gray-800 text-white rounded-lg shadow-lg p-4 space-y-2 w-48">
           <Link
            to="/"// default path 
            className="block px-4 py-2 hover:bg-gray-700 rounded"
            onClick={() => setOpen(false)} // close menu on click
          >
            6X6
          </Link>
          <Link
            to="/Inbox"
            className="block px-4 py-2 hover:bg-gray-700 rounded"
            onClick={() => setOpen(false)} // close menu on click
          >
            9x9
          </Link>
          <Link
            to="/12X12"
            className="block px-4 py-2 hover:bg-gray-700 rounded"
            onClick={() => setOpen(false)}
          >
            12x12
          </Link>
          <Link
            to="/16X16"
            className="block px-4 py-2 hover:bg-gray-700 rounded"
            onClick={() => setOpen(false)}
          >
            16X16
          </Link>
          <Link
            to="/18X18"
            className="block px-4 py-2 hover:bg-gray-700 rounded"
            onClick={() => setOpen(false)}
          >
            18X18
          </Link>
        </nav>
      )}
    </div>
  );
}
