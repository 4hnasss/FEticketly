import { useParams, useNavigate } from "react-router-dom";
import Slider from "react-slick";
import moviesData from "../data/MoviesData";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

function Movies() {
  const { brandId, branchId } = useParams();
  const navigate = useNavigate();

  const brand = moviesData[brandId];
  if (!brand) {
    return <div className="text-white text-center mt-20">Brand tidak ditemukan</div>;
  }

  const branch = brand.branches[branchId];
  if (!branch) {
    return <div className="text-white text-center mt-20">Cabang tidak ditemukan</div>;
  }

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 450,
    slidesToShow: 6,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="bg-gradient-to-r from-black via-black to-blue-900 min-h-screen text-white">
      <Navbar />
      
      {/* 🔹 Bungkus konten utama dengan motion.div */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}   // mulai transparan dan sedikit turun
        animate={{ opacity: 3, y: 0 }}     // muncul dan geser ke posisi normal
        transition={{ duration: 1, ease: "easeOut" }} // durasi animasi
        className="pt-35"
      >
        <h2 className="text-center text-5xl font-bold mt-4">
          {brand.brandName} - {branch.branchName}
        </h2>

        {/* Sedang tayang */}
        <div className="px-10 mt-6">
          <p className="text-2xl font-semibold mb-4">Sedang tayang :</p>
          <Slider {...sliderSettings}>
            {branch.nowPlaying.map((movie) => (
              <motion.div
                key={movie.id}
                className="px-3 cursor-pointer"
                whileHover={{ scale: 1.05 }} // efek hover
                onClick={() => navigate(`/movie-detail/${brandId}/${branchId}/${movie.id}`)}
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="rounded-lg w-[350px] h-[420px] object-cover"
                />
                <div className="mt-3">
                  <p className="text-sm font-semibold truncate">{movie.title}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-gray-800 text-xs rounded-full">
                    {movie.duration}
                  </span>
                </div>
              </motion.div>
            ))}
          </Slider>
        </div>

        {/* Akan tayang */}
        <div className="px-10 mt-6">
          <p className="text-2xl font-semibold mb-4">Akan tayang :</p>
          <Slider {...sliderSettings}>
            {branch.comingSoon.map((movie) => (
              <motion.div
                key={movie.id}
                className="px-3 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate(`/movie-detail/${brandId}/${branchId}/${movie.id}`)}
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="rounded-lg w-[350px] h-[420px] object-cover"
                />
                <div className="mt-3">
                  <p className="text-sm font-semibold truncate">{movie.title}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-gray-800 text-xs rounded-full">
                    {movie.duration}
                  </span>
                </div>
              </motion.div>
            ))}
          </Slider>
        </div>
      </motion.div>
    </div>
  );
}

export default Movies;
