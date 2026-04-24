import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function DenmarkStrait() {
  const csataNeve = "Denmark Strait";
  const [resztvevok, setResztvevok] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://localhost:7074/api/Csata/Resztvevok/${encodeURIComponent(csataNeve)}`)
      .then(res => res.json())
      .then(data => {
        setResztvevok(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Hiba:", err);
        setLoading(false);
      });
  }, []);

  function torles(hajoNev) {
    // 13. Confirm ablak
    const megerosites = confirm("Biztosan szeretnéd törölni?");
    if (!megerosites) return;

    // 12. Törlés API hívás
    fetch(
      `https://localhost:7074/api/Kimenet/KimenetTorles/${encodeURIComponent(csataNeve)}/${encodeURIComponent(hajoNev)}`,
      { method: "DELETE" }
    )
      .then(async res => {
        if (res.ok) {
          // 14. Sikeres törlés → alert + navigáció
          alert("Sikeres törlés!");
          navigate("/");
        } else {
          // 15. Hiba esetén szerver üzenet kiírása
          const errorText = await res.text();
          console.error("Szerver hiba:", errorText);
        }
      })
      .catch(err => console.error("Hálózati hiba:", err));
  }

  if (loading) {
    return <div className="container mt-4"><h3>Betöltés...</h3></div>;
  }

  return (
    <div className="container mt-4">
      <h2>{csataNeve}</h2>

      <ul className="list-group mt-4">
        {resztvevok.map((hajo, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {hajo}
            <FaTrash
              style={{ cursor: "pointer", color: "red" }}
              onClick={() => torles(hajo)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}




