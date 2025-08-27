import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaSearch, FaChevronRight, FaMapMarkerAlt } from "react-icons/fa";
import Navbar from "../components/Navbar";
import branchesData from "../data/BranchesData";
import { motion } from "framer-motion"; // 🔹 Tambahkan ini

function Branches() {
  const { brandId } = useParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const branches = branchesData[brandId] || [];

  const filteredBranches = branches.filter((b) =>
    b.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleBranchClick = (branch) => {
    navigate(`/movies/${brandId}/${branch.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-black to-[#000033] text-white relative">
      <Navbar />

      {/* 🔹 Animasi kotak utama */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}  // awalnya transparan & agak turun
        animate={{ opacity: 1, y: 0 }}    // muncul & geser ke posisi normal
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-black/30 border border-gray-500 rounded-3xl px-20 py-14 w-full max-w-5xl mt-20"
      >
        <h1 className="text-center text-6xl font-bold mb-10">
          Pilih lokasi kamu
        </h1>

        <div className="relative mb-10">
          <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
          <input
            type="text"
            placeholder="Cari kota..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-16 pr-6 py-5 rounded-full bg-white text-black outline-none text-2xl"
          />
        </div>

        <hr className="border-gray-500 mb-10" />

        {/* 🔹 Animasi daftar cabang (staggered) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="space-y-6"
        >
          {filteredBranches.map((branch) => (
            <motion.button
              key={branch.id}
              onClick={() => handleBranchClick(branch)}
              className="flex items-center space-x-4 hover:underline text-3xl"
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <FaMapMarkerAlt className="text-blue-500" />
              <span>{branch.city}</span>
            </motion.button>
          ))}
        </motion.div>

        <div className="flex justify-end mt-8">
          <FaChevronRight className="text-gray-300 text-4xl" />
        </div>
      </motion.div>
    </div>
  );
}

export default Branches;
