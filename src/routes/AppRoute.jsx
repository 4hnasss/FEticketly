import {Route, Routes} from "react-router-dom";
import App from "../App";
import MainLayout from "../layouts/MainLayout";
import Movies from "../pages/Movies";
import MovieDetail from "../pages/MovieDetail";
import Branches from "../pages/Branches";
import Seat from "../pages/Seat";
import Login from "../pages/auth/Login";
function AppRoute() {
    return (
        <Routes>
                <Route path="/" element={<App />} />
                <Route path="/branches/:brandId" element={<Branches />} />
                <Route path="/movies/:brandId/:branchId" element={<Movies />} />
                <Route path="/movie-detail/:brandId/:branchId/:movieId" element={<MovieDetail />} />
                <Route path="/seat/:brandId/:branchId/:movieId" element={<Seat />} />
                <Route path="/login" element={<Login />} />
        </Routes>
    );
}

export default AppRoute;