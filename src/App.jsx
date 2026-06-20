import s from "./App.module.css";
import logo from "/oo.png";
import { api } from "./constants/api";
import { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";

function App() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState();
  const [inputPage, setInputPage] = useState("");

  useEffect(() => {
    const carrega = async () => {
      try {
        const response = await api.get(`/characters?page=${page}`);

        console.log(response.data);

        setData(response.data.items);
      } catch (error) {
        console.error("Não foi possível buscar personagens", error);
      }
    };

    if (page) {
      carrega();
    }
  }, [page]);

  return (
    <>
      <div className={s.wrapImg}>
        <img src={logo} alt="logo" className={s.logo} />
      </div>

      <div className={s.wrapInputs}>
        <label>Digite uma página de 1 a 6</label>

        <input
          type="number"
          min={1}
          max={6}
          placeholder="1/42"
          value={inputPage}
          onChange={(e) => setInputPage(e.target.value)}
        />

        <button onClick={() => setPage(Number(inputPage))}>
          BUSCAR
        </button>
      </div>

      <main>
        {data.map((item) => (
          <Tilt key={item.id}>
            <div className={s.card}>
              <img src={item.image} alt={item.name} />

              <div>
                <h2>{item.name}</h2>
                <p>Raça: {item.race}</p>
                <p>Genero: {item.gender}</p>
                <p>KI: {item.ki}</p>
                <p>Afiliação: {item.affiliation}</p>
              </div>
            </div>
          </Tilt>
        ))}
      </main>
    </>
  );
}

export default App;