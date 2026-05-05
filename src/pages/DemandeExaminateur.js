import { useEffect, useState } from "react";
import axios from "axios";

function DemandeExaminateur() {
  const [examinateurs, setExaminateurs] = useState([]);
  const [selectedExaminateur, setSelectedExaminateur] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [data, setData] = useState([]);
  // CORRECTION : Utilisation de 'errors' (objet) au lieu de 'error' (string)
  const [errors, setErrors] = useState({});

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  // pagination
const indexOfLast = currentPage * itemsPerPage;
const indexOfFirst = indexOfLast - itemsPerPage;
const currentData = data.slice(indexOfFirst, indexOfLast);

const totalPages = Math.ceil(data.length / itemsPerPage);

  // charger examinateurs
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/examinateurs")
      .then(res => setExaminateurs(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSearch = () => {
    let newErrors = {};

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
      newErrors.dateFin = "Date fin invalide";
    }


    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    axios.get("http://127.0.0.1:8000/api/demandes-by-examinateur", {
      params: {
        date_debut: dateDebut,
        date_fin: dateFin,
        examinateur: selectedExaminateur
      }
    })
    .then(res => setData(res.data))
    .catch(err => console.error(err));
    setCurrentPage(1);
  };

  return (
    <div>
      <h2>Demande par examinateur</h2>

      {/* FILTRE */}
      <div className="filter-bar">
        <div>
          <select onChange={e => setSelectedExaminateur(e.target.value)}>
            <option value="">Choisir examinateur</option>
            {examinateurs.map((e, i) => (
              <option key={i} value={e.code_examinateur}>
                {e.code_examinateur} ({e.total})
              </option>
            ))}
          </select>
          {/* CORRECTION : Utilisation de errors.examinateur */}
          {errors.examinateur && <p style={{ color: "red" }}>{errors.examinateur}</p>}
        </div>

        <div>
          <input type="date" onChange={e => setDateDebut(e.target.value)} />
          {errors.dateDebut && <p style={{ color: "red" }}>{errors.dateDebut}</p>}
        </div>

        <div>
          <input type="date" onChange={e => setDateFin(e.target.value)} />
          {errors.dateFin && <p style={{ color: "red" }}>{errors.dateFin}</p>}
        </div>

        <button onClick={handleSearch}>Rechercher</button>
      </div>

      {/* TABLEAU */}
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Etat</th>
            <th>Type</th>
            <th>Numero CN</th>
            <th>ICE</th>
            <th>Examinateur</th>
            <th>Date Decision</th>
            <th>Appellation</th>
            <th>Nom</th>
          </tr>
        </thead>

        <tbody>
          {currentData.map((d, i) => (
            <tr key={i}>
              <td>{d.id}</td>
              <td>{d.code_etat}</td>
              <td>{d.code_type_demande}</td>
              <td>{d.numero_cn}</td>
              <td>{d.ice}</td>
              <td>{d.code_examinateur}</td>
              <td>{d.date_decision}</td>
              <td>{d.appellation}</td>
              <td>{d.nom}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: "20px", textAlign: "center" }}>
  {[...Array(totalPages)].map((_, i) => (
    <button
      key={i}
      onClick={() => setCurrentPage(i + 1)}
      style={{
        margin: "5px",
        padding: "8px 12px",
        background: currentPage === i + 1 ? "#0ea5e9" : "#ccc",
        color: "white",
        border: "none",
        borderRadius: "5px"
      }}
    >
      {i + 1}
    </button>
  ))}
</div>
    </div>
  );
}

export default DemandeExaminateur;