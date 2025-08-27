import React from "react";

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-black to-[#000033] text-white">
      {/* Logo pojok kiri atas */}
      <div className="absolute top-6 left-6 flex items-center space-x-2">
        <img src="/ticketly.png" alt="TiketLy Logo" className="w-14 h-14" />
        <span className="text-3xl font-semibold">TiketLy</span>
      </div>

      {/* Card Login */}
      <div className="bg-transparent flex flex-col items-center border border-gray-500 rounded-[5px] p-12 w-[870px] p-[150px] max-lg shadow-lg">
        <h1 className="text-center text-4xl font-bold mb-4 translate p-[20px] -translate-y-[35px]">
          Selamat datang kembali!
        </h1>
        <div className="border-t border-gray-500 mb-8 mx-auto w-3/4 -translate-y-[35px]"></div>

        {/* Input Email */}
        <input
          type="email"
          placeholder="Masukkan email..."
          className="w-[600px] mb-6 px-5 py-5 text-lg rounded-[20px] bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 -translate-y-[10px]"
        />

        {/* Input Password */}
        <input
          type="password"
          placeholder="Masukkan password..."
          className="w-[600px] mb-6 px-5 py-5 text-lg rounded-[20px] bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 translate-y-[5px]"
        />

        {/* Tombol Login */}
        <button className="w-[250px] py-5 text-lg rounded-full bg-blue-900 hover:bg-blue-800 font-semibold shadow-[0_0_20px_rgba(0,0,255,0.6)] transition duration-200 translate-y-[43px]">
          LOGIN
        </button>
      </div>
    </div>
  );
}

export default Login;
