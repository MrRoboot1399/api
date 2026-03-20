import { useEffect, useState } from "react";
import { Table, Container } from "react-bootstrap"; //aqui se importa los componentes bootstrap

function Api() {
  const [personajes, setPersonajes] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character") //aqui se llama la api
      .then(res => res.json()) //se hace esto para convertir a formato json
      .then(data => setPersonajes(data.results.slice(0, 20))); // aqui elegimos 20 personajes
  }, []);//igual se ejecuta una sola vez cuando se monta el componente

  return (
    <Container>
      <h2 >Personajes Rick and Morty</h2> {/*titulo*/}

      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Especie</th>
            <th>Status</th>
            <th>Género</th>
          </tr>
        </thead>
        <tbody>
          {personajes.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.species}</td>
              <td>{p.status}</td>
              <td>{p.gender}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default Api;