import { useEffect, useState } from "react";

function Apii() {
  const [datos, setDatos] = useState([]);

  useEffect(() => {
    fetch("https://meowfacts.herokuapp.com/?count=5")
      .then(res => res.json())
      .then(data => setDatos(data.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}> Datos de Gatos</h2>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px"
      }}>
        
        {datos.map((d, i) => (
          <div key={i} style={{
            width: "200px",
            border: "2px solid black",
            borderRadius: "10px",
            padding: "10px",
            textAlign: "center",
           
          }}>
            
            <p>{d}</p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Apii;