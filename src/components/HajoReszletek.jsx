import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function HajoReszletek() {
  const { nev } = useParams();
  const navigate = useNavigate();

  const [hajo, setHajo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://localhost:7074/api/Hajo/ByName/${encodeURIComponent(nev)}`)
      .then(res => res.json())
      .then(data => {
        setHajo(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Hiba a lekérés során:", err);
        setLoading(false);
      });
  }, [nev]);

  if (loading) {
    return <div className="container mt-4"><h3>Betöltés...</h3></div>;
  }

  if (!hajo) {
    return <div className="container mt-4"><h3>Nincs ilyen hajó.</h3></div>;
  }

  return (
    <div className="container mt-4">

      <h2>{hajo.nev}</h2>

      <div className="card mt-4 shadow-sm">
        <div className="card-body">

          <p><strong>Osztály:</strong> {hajo.osztaly}</p>
          <p><strong>Felavatva:</strong> {hajo.felavatva}</p>
          <p><strong>Ágyúk száma:</strong> {hajo.agyukSzama}</p>
          <p><strong>Kaliber:</strong> {hajo.kaliber}</p>
          <p><strong>Vízkiszorítás:</strong> {hajo.vizkiszoritas}</p>

        </div>
      </div>

      <button
        className="btn btn-primary mt-4"
        onClick={() => navigate("/")}
      >
        Vissza a csatahajókhoz
      </button>

    </div>
  );
}

