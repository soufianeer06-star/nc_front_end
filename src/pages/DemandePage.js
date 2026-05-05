import { useState } from "react";
import axios from "axios";


function DemandePage() {
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [data, setData] = useState([]);
const [errors, setErrors] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  // index début / fin
const indexLast = currentPage * rowsPerPage;
const indexFirst = indexLast - rowsPerPage;

// données à afficher
const currentData = data.slice(indexFirst, indexLast);

// nombre total pages
const totalPages = Math.ceil(data.length / rowsPerPage);
 

const handleSearch = () => {

  let newErrors = {};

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

  // STOP si erreur
  if (Object.keys(newErrors).length > 0) return;

  

  setErrors({});

  axios.get("http://127.0.0.1:8000/api/demandes", {
    params: {
      date_debut: dateDebut,
      date_fin: dateFin
    }
  })
  .then(res => setData(res.data))
  .catch(err => console.error(err));
};

  return (
    <div>

      <h2>Demande</h2>

      {/* FILTRE */}
      <div className="filter-bar">

  <div>
    {errors.dateDebut && <p className="error">{errors.dateDebut}</p>}
    <input type="date" onChange={e => setDateDebut(e.target.value)} />
  </div>

  <div>
    {errors.dateFin && <p className="error">{errors.dateFin}</p>}
    <input type="date" onChange={e => setDateFin(e.target.value)} />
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

  {/* PRECEDENT */}
  <button
    onClick={() => setCurrentPage(currentPage - 1)}
    disabled={currentPage === 1}
  >
    ⬅
  </button>

  {/* NUMEROS */}
  {[...Array(totalPages)].map((_, i) => (
    <button
      key={i}
      onClick={() => setCurrentPage(i + 1)}
      style={{
        margin: "5px",
        fontWeight: currentPage === i + 1 ? "bold" : "normal"
      }}
    >
      {i + 1}
    </button>
  ))}

  {/* SUIVANT */}
  <button
    onClick={() => setCurrentPage(currentPage + 1)}
    disabled={currentPage === totalPages}
  >
    ➡
  </button>

</div>
    </div>
  );
}

export default DemandePage;