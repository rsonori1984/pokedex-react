import { useState, useEffect } from "react";
import { Button } from "primereact/button";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PokemonDetails from "./pages/PokemonDetails";

function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [dark]);

  return (
    <>
      <div style={{ padding: "1rem", textAlign: "right" }}>
        <Button
          icon={dark ? "pi pi-sun" : "pi pi-moon"}
          onClick={() => setDark(!dark)}
          rounded
        />
      </div>

      {
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/:name" element={<PokemonDetails />} />
        </Routes>
      </BrowserRouter>}
    </>
  );
}

export default App;