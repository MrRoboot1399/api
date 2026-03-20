import { BrowserRouter, Routes, Route, Link } from "react-router-dom"; //se importa react-dom
import Api from "./Api";     // api persoanjes rick and morty
import Apii from "./Apii";   // api Gatos
function App() {
  return (
    <BrowserRouter>
    
      <div className="container mt-1 mb-1 text-center">
        <Link to="/" className="btn btn-dark me-2">personajes Rick and Morty</Link>
        <p></p>
        <Link to="/gatos" className="btn btn-warning">Gatos</Link>
      </div>

      {/* Rutas de las 2 apis */}
      <Routes>
        <Route path="/" element={<Api />} />       {/* ruta personajes rick ando mrty */}
        <Route path="/gatos" element={<Apii />} /> {/*  ruta de los Gatos */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;