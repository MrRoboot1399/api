import { useEffect, useState } from "react";

function Apii() {
  const [datos, setDatos] = useState([]);// // Estado para guardar los datos de la api

  useEffect(() => {
     // fetch llamada a la apii de datos de gatos
    fetch("https://meowfacts.herokuapp.com/?count=5")
      .then(res => res.json())//convierte dtos a json
      .then(data => setDatos(data.data));//guarda los datos 
  }, []);//el arreglo ejecuta solo una vez

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}> Datos de Gatos</h2> {/*titulo y centrado*/}

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px"
      }}> {/*contenedor para las tarjetas */}
        
        {datos.map((d, i) => (
          <div key={i} style={{
            width: "200px",
            border: "2px solid black",
            borderRadius: "10px",
            padding: "10px",
            textAlign: "center",
           
          }}>
            
            <p>{d}</p> {/*muestra los datos*/}
          </div>
        ))}

      </div>
    </div>
  );
}

export default Apii;