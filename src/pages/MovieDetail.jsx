import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import moviesData from "../data/MoviesData";
import { FaArrowLeft } from "react-icons/fa";
import Navbar from "../components/Navbar";

function MovieDetail() {
  const { brandId, branchId, movieId } = useParams();
  const navigate = useNavigate();
  const [selectedTime, setSelectedTime] = useState("13:00");

  const brand = moviesData[brandId];
  const branch = brand?.branches[branchId];
  const movie =
    branch &&
    [...branch.nowPlaying, ...branch.comingSoon].find(
      (m) => m.id.toString() === movieId
    );

  if (!brand) return <div className="text-white text-center mt-20">Brand tidak ditemukan</div>;
  if (!branch) return <div className="text-white text-center mt-20">Cabang tidak ditemukan</div>;
  if (!movie) return <div className="text-white text-center mt-20">Film tidak ditemukan</div>;

  const showtimes = ["13:00", "15:30", "18:15", "20:30"];
  return (
    <div className="bg-gradient-to-b from-black to-[#0a0a2a] min-h-screen text-white flex flex-col items-center p-35">
      {/* Back Button */}
      <Navbar/>
      <div
        className="flex items-center gap-2 w-full cursor-pointer mb-3 text-sm "
        onClick={() => navigate(-1)}
      >
        <FaArrowLeft className="text-lg" />
        <span className="font-semibold">TiketLy</span>
      </div>

      <div className="p-15">
      {/* Poster */}
      <div className="border border-gray-500 p-20 rounded-lg w-[1500px] h-[1300px] flex flex-col items-center">
        <div className="border border-gray-500 p-2 rounded-lg w-[520px] h-[720px] flex flex-col items-center">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-[500px] h-[700px] object-cover rounded-lg"
          />
          </div>

      

      {/* Judul & Info */}
      <div className="text-center mt-5">
        <h1 className="text-4xl font-semibold uppercase">
          {movie.title}
        </h1>
        <div className="flex justify-center gap-3 mt-2 text-xs">
          <span className="bg-white text-black px-8 py-3 rounded-md font-semibold">
            {movie.duration}
          </span>
          <span className="bg-white text-black px-4 py-3 rounded-md font-semibold">
            13+
          </span>
        </div>

        {/* Sinopsis */}
        <div className="mt-3 text-[15px] max-[720px] mx-auto text-gray-300 leading-relaxed">
          <p className="text-3xl font-semibold">Sinopsis :</p>
          <div className="border-t border-gray-600 my-5 w-90 mx-auto"></div>
          <p className="text-2xl mt-1 font-inria">{movie.synopsis}</p>
        </div>
      </div>
      </div>
      {/* Jadwal */}
      <div className="mt-5 w-full text-center text-sm">
        <h2 className="font-bold text-5xl">Today</h2>
        <p className="text-gray-300 text-3xl ">Jumat 8 Agustus 2025</p>
        <div className="border-t border-gray-600 my-2 w-1/2 mx-auto"></div>

        {/* Pilihan Jam */}
        <div className="flex justify-center gap-3">
          {showtimes.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`px-15 py-1 rounded-full border ${
                selectedTime === time
                  ? "bg-white text-black font-semibold"
                  : "border-white text-white"
              } text-2xl`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
      </div>

      {/* Pick Seat Button */}
      <button
        className="mt-5 bg-white text-black px-25 py-5 rounded-lg font-semibold text-sm hover:scale-105 transition-transform"
        onClick={() =>
          navigate(`/seat/${brandId}/${branchId}/${movieId}?time=${selectedTime}`)
        }
      >
        Pick seat
      </button>

    </div>
  );
}

export default MovieDetail;
