import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";

const Seat = () => {
  const { brandId, branchId, movieId } = useParams();
  const query = new URLSearchParams(useLocation().search);
  const time = query.get("time");

  // Data kursi terjual (contoh)
  const soldSeats = ["F9", "F8", "H4", "H3", "F3", "F2", "B10", "B9", "B8", "B7", "D4", "A4", "A3", "A2", "A1"];

  // Data layout kursi
  const leftSeats = {
    K: ["K10", "K9", "K8", "K7", "K6"],
    J: ["J10", "J9", "J8", "J7", "J6"],
    H: ["H10", "H9", "H8", "H7", "H6"],
    G: ["G10", "G9", "G8", "G7", "G6"],
    F: ["F10", "F9", "F8", "F7", "F6"],
    E: ["E10", "E9", "E8", "E7", "E6"],
    D: ["D10", "D9", "D8", "D7", "D6"],
    C: ["C10", "C9", "C8", "C7", "C6"],
    B: ["B12", "B11", "B10", "B9", "B8", "B7"],
    A: ["A12", "A11", "A10", "A9", "A8", "A7", "A6"]
  };

  const rightSeats = {
    K: ["K5", "K4", "K3", "K2", "K1"],
    J: ["J5", "J4", "J3", "J2", "J1"],
    H: ["H5", "H4", "H3", "H2", "H1"],
    G: ["G5", "G4", "G3", "G2", "G1"],
    F: ["F5", "F4", "F3", "F2", "F1"],
    E: ["E5", "E4", "E3", "E2", "E1"],
    D: ["D5", "D4", "D3", "D2", "D1"],
    C: ["C5", "C4", "C3", "C2", "C1"],
    B: ["B6", "B5", "B4", "B3", "B2", "B1"],
    A: ["A5", "A4", "A3", "A2", "A1"]
  };

  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    if (soldSeats.includes(seat)) return;
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  const isWeekend = () => {
    const date = new Date("2025-08-08T" + time); // contoh
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const ticketPrice = isWeekend() ? 35000 : 25000;
  const totalPrice = selectedSeats.length * ticketPrice;

  const SeatButton = ({ seat }) => {
    let bg = "bg-white text-black";
    if (soldSeats.includes(seat)) bg = "bg-red-600 text-white";
    if (selectedSeats.includes(seat)) bg = "bg-green-500 text-white";
    return (
      <button
        onClick={() => toggleSeat(seat)}
        className={`${bg} w-12 h-10 m-1 rounded-md font-bold`}
      >
        {seat}
      </button>
    );
  };

  return (
    <div className="flex flex-col items-center text-white min-h-screen bg-gradient-to-b from-black to-indigo-950 p-6">
      <h2 className="text-lg">{new Date("2025-08-08").toDateString()} {time}</h2>
      <h1 className="text-3xl font-bold my-2">DEPAN</h1>
      <div className="w-full border-t border-gray-400 my-2"></div>

      {/* Seat layout */}
      <div className="flex">
        {/* Left seats */}
        <div>
          {Object.entries(leftSeats).map(([row, seats]) => (
            <div key={row} className="flex items-center">
              {seats.map((seat) => (
                <SeatButton key={seat} seat={seat} />
              ))}
              <span className="ml-2 w-5">{row}</span>
            </div>
          ))}
        </div>

        {/* Middle aisle */}
        <div className="flex flex-col justify-center mx-6">
          <span className="rotate-90 text-lg">Jalan masuk</span>
        </div>

        {/* Right seats */}
        <div>
          {Object.entries(rightSeats).map(([row, seats]) => (
            <div key={row} className="flex items-center">
              {seats.map((seat) => (
                <SeatButton key={seat} seat={seat} />
              ))}
              <span className="ml-2 w-5">{row}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex space-x-6 mt-8">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-white border mr-2"></div>
          <span>Kursi Tersedia</span>
        </div>
        <div className="flex items-center">
          <div className="w-6 h-6 bg-red-600 mr-2"></div>
          <span>Kursi Terjual</span>
        </div>
        <div className="flex items-center">
          <div className="w-6 h-6 bg-green-500 mr-2"></div>
          <span>Kursi Terpilih</span>
        </div>
      </div>

      {/* Price info */}
      <div className="mt-6 text-lg">
        Jumlah Tiket: {selectedSeats.length} <br />
        Price: IDR {totalPrice.toLocaleString("id-ID")}
      </div>
      <div className="text-sm mt-2">
        Harga per tiket: <br />
        Weekday: IDR 25.000 <br />
        Weekend: IDR 35.000
      </div>

      {/* Checkout button */}
      <button className="mt-6 bg-blue-900 px-8 py-3 rounded-full text-white text-lg shadow-lg hover:scale-105 transition">
        Checkout
      </button>
    </div>
  );
};

export default Seat;
