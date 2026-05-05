import { useEffect, useState } from "react";
import axios from "axios";

function StatsExaminateur() {
  const [examinateurs, setExaminateurs] = useState([]);
  const [selectedExaminateur, setSelectedExaminateur] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [stats, setStats] = useState([]);
  const [errors, setErrors] = useState({}); // ✅ IMPORTANT

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/examinateurs")
      .then(res => setExaminateurs(res.data));
  }, []);

  const handleSearch = () => {

    let newErrors = {}; // ✅ objet erreurs

    if (!selectedExaminateur) {
      newErrors.examinateur = "Choisir un examinateur";
    }

    if (!dateDebut) {
      newErrors.dateDebut = "Date début obligatoire";
    }

    if (!dateFin) {
      newErrors.dateFin = "Date fin obligatoire";
    }

    if (dateDebut && dateFin && dateDebut > dateFin) {
      newErrors.dateFin = "Date fin doit être supérieure à date début";
    }

    setErrors(newErrors);

    // ❌ STOP si erreurs
    if (Object.keys(newErrors).length > 0) return;

    axios.get("http://127.0.0.1:8000/api/stats-examinateur", {
      params: {
        date_debut: dateDebut,
        date_fin: dateFin,
        examinateur: selectedExaminateur
      }
    })
    .then(res => {
      setStats(res.data);
    })
    .catch(err => console.error(err));
  };

  return (
    <div>

      <h2>Statistiques par examinateur</h2>

      <div className="filter-bar">

        {/* EXAMINATEUR */}
        <div className="field">
          {errors.examinateur && (
            <p className="error">{errors.examinateur}</p>
          )}

          <select
            value={selectedExaminateur}
            onChange={e => setSelectedExaminateur(e.target.value)}
          >
            <option value="">Choisir examinateur</option>
            {examinateurs.map((e, i) => (
              <option key={i} value={e.code_examinateur}>
                {e.code_examinateur}
              </option>
            ))}
          </select>
        </div>

        {/* DATE DEBUT */}
        <div className="field">
          {errors.dateDebut && (
            <p className="error">{errors.dateDebut}</p>
          )}

          <input
            type="date"
            value={dateDebut}
            onChange={e => setDateDebut(e.target.value)}
          />
        </div>

        {/* DATE FIN */}
        <div className="field">
          {errors.dateFin && (
            <p className="error">{errors.dateFin}</p>
          )}

          <input
            type="date"
            value={dateFin}
            onChange={e => setDateFin(e.target.value)}
          />
        </div>

        <button onClick={handleSearch}>
          Rechercher
        </button>

      </div>

      {/* TABLE */}
      {stats.length > 0 && (
        <table className="stats-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Nombre</th>
            </tr>
          </thead>

          <tbody>
            {stats.map((s, i) => (
              <tr key={i}>
                <td>{s.label}</td>
                <td>{s.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

    </div>
  );
}

export default StatsExaminateur;