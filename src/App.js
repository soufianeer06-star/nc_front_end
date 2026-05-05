import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import DemandePage from "./pages/DemandePage";
import DemandeExaminateur from "./pages/DemandeExaminateur";
import StatsExaminateur from "./pages/StatsExaminateur";
import StatistiquePage from "./pages/StatistiquePage"; // ✅ NEW
import LoginPage from "./pages/LoginPage";

function App() {
  const isAuth = localStorage.getItem("auth");
  const location = useLocation();

  return (
    <div className="app-container">

      {isAuth && location.pathname !== "/login" && <Sidebar />}

      <div className="content">
        <Routes>

          {/* LOGIN */}
          <Route path="/login" element={<LoginPage />} />

          {/* ROUTES PROTEGEES */}
          <Route
            path="/demande"
            element={isAuth ? <DemandePage /> : <Navigate to="/login" />}
          />

          <Route
            path="/demande-examinateur"
            element={isAuth ? <DemandeExaminateur /> : <Navigate to="/login" />}
          />
{/*
          <Route
            path="/stats-examinateur"
            element={isAuth ? <StatsExaminateur /> : <Navigate to="/login" />}
          />
*/}

          {/* ✅ NOUVELLE PAGE STATISTIQUE */}
          <Route
            path="/statistique"
            element={isAuth ? <StatistiquePage /> : <Navigate to="/login" />}
          />

          {/* REDIRECTION */}
          <Route
            path="/"
            element={
              isAuth ? <Navigate to="/demande" /> : <Navigate to="/login" />
            }
          />

        </Routes>
      </div>

    </div>
  );
}

export default App;