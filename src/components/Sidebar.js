import { NavLink } from "react-router-dom";
import { Link } from 'react-router-dom';

function Sidebar() {

  const handleLogout = () => {
    localStorage.removeItem("auth"); // supprimer login
    window.location.href = "/login"; // redirection
  };

  return (
    <div className="sidebar">
      <h3>Menu</h3>

      <NavLink to="/demande">
        <button>Demande</button>
      </NavLink>

      <NavLink to="/demande-examinateur">
        <button>Demande par examinateur</button>
      </NavLink>
{/*
      <NavLink to="/stats-examinateur">
        <button>Nombre de demande</button>
      </NavLink>
*/}

      <Link to="/statistique">
        <button>
    Statistique
  </button>
</Link>

      {/* LOGOUT */}
      <button
        onClick={handleLogout}
        style={{ marginTop: "40px", background: "#ef4444" }}
      >
        Logout
      </button>

    </div>
  );
}

export default Sidebar;