import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    axios.post("http://127.0.0.1:8000/api/login", {
      email,
      password
    })
    .then(res => {
      localStorage.setItem("auth", "true");
      navigate("/demande");
    })
    .catch(() => {
      setError("Email ou mot de passe incorrect");
    });
  };

  return (
    <div className="login-container">

      <div className="login-box">

        <h2>🔐 Connexion</h2>
        <p className="login-subtitle">Bienvenue dans votre espace</p>

        <div className="input-group">
          <input
            type="email"
            placeholder=" "
            onChange={e => setEmail(e.target.value)}
          />
          <label>Email</label>
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder=" "
            onChange={e => setPassword(e.target.value)}
          />
          <label>Mot de passe</label>
        </div>

        {error && <p className="error">{error}</p>}

        <button onClick={handleLogin}>
          Se connecter
        </button>

      </div>

    </div>
  );
}

export default LoginPage;