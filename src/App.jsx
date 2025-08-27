import React from "react";
import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();

  const brands = [
    { id: 1, name: "Cinema XXI", logo: "/xxi.png" },
    { id: 2, name: "CGV", logo: "/cgv.png" },
    { id: 3, name: "Cinepolis", logo: "/cinepolis.png" },
    { id: 4, name: "IMAX", logo: "/imax.png" },
    { id: 5, name: "Movimax", logo: "/movimax.png" },
  ];

  const handleBrandClick = (brand) => {
    navigate(`/branches/${brand.id}`);
  };


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-black via-black to-[#000033] p-6 text-white">
      {/* Logo Header */}
      <div className="flex items-center space-x-2 absolute top-6 left-6">
        <img src="/ticketly.png" alt="TiketLy Logo" className="w-25 h-25 drop-shadow-[0_0_8px_white]" />
        <span className="text-4xl font-inria">TiketLy</span>
      </div>

      {/* Judul */}
      <div className="text-center mb-8 mt-10">
        <h1 className="text-4xl font-liberti">Selamat datang!</h1>
        <p className="text-4xl font-liberti">
          Silahkan pilih brand bioskop Anda
        </p>
      </div>

      {/* Pilihan Brand */}
      <div className="space-y-4 w-full max-w-lg">
        {brands.map((brand) => (
          <button
            key={brand.id}
            onClick={() => handleBrandClick(brand)}
            className="w-full border border-gray-400 rounded-lg py-4 px-6 flex justify-center items-center bg-black hover:shadow-[0_0_15px_white] transition duration-200"
          >
            <img src={brand.logo} alt={brand.name} className="h-15 " />
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
