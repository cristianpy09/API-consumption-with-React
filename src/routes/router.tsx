import { Route, Routes } from "react-router-dom";

import Dashboard from "../pages/dashboard";
import Login from "../pages/login";
import About from "../pages/about";
import Rickam from "../pages/rickAndMorty";

import PublicRoute from "../components/publicRoutes";
import PrivateRoute from "../components/privateRoutes";
import MainLayout from "../layout/publicLayout"; // renombrado por claridad
import DragonBallapi from "../pages/dragonBall";

export default function AppRoutes() {
    return (
        <Routes>
            {/* Rutas privadas */}
            <Route
                element={
                    <PrivateRoute>
                        <MainLayout />
                    </PrivateRoute>
                }
            >
                <Route path="/dashboard" element={<Dashboard />} />
            </Route>

            {/* Ruta pública */}
            <Route
                path="/login"
                element={
                    <PublicRoute>
                        <Login />
                    </PublicRoute>
                }

            />


            <Route
                path="/about"
                element={

                    <About />

                }
            />

            <Route
                path="/RickAm"
                element={
                    <PrivateRoute>
                        <Rickam />
                    </PrivateRoute>
                    

                }
            />

<Route
                path="/Dbz"
                element={

                    <DragonBallapi/>

                }
            />

            {/* Página no encontrada */}
            <Route path="*" element={<About />} />
        </Routes>
    );
}
