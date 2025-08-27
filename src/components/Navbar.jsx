import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-gradient-to-t from-black to-[#000080] shadow-sm">
      {/* Logo */}
      <div
        className="flex items-center space-x-2 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img
          src="/ticketly.png"
          alt="TiketLy Logo"
          className="w-25 h-25 drop-shadow-[0_0_8px_white]"
        />
        <span className="text-3xl font-inria font-semibold text-white">
          TiketLy
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
