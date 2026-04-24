import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HajokListaja() {
  const [hajok, setHajok] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://localhost:7074/api/Hajo/All")
      .then(res => res.json())
      .then(data => {
        setHajok(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="container mt-4"><h3>Betöltés...</h3></div>;
  }

  return (
    <div className="container mt-4">
      <h2>Csatahajók</h2>

      <div className="row mt-4">
        {hajok.map(hajo => (
          <div className="col-md-4 mb-3" key={hajo.id}>
            <Link
              to={`/hajo/${encodeURIComponent(hajo.nev)}`}
              className="text-decoration-none"
            >
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{hajo.nev}</h5>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}





