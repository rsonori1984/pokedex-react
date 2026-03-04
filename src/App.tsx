import { useState, useEffect } from "react";
import { Button } from "primereact/button";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PokemonDetails from "./pages/PokemonDetails";

function App() {
  // const [dark, setDark] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

useEffect(() => {
  const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;

  if (savedTheme) {
    setTheme(savedTheme);
    document.body.classList.add(savedTheme);
  } else {
    document.body.classList.add("light");
  }
}, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);

    document.body.classList.remove("light", "dark");
    document.body.classList.add(newTheme);

    localStorage.setItem("theme", newTheme);
  };

  return (
    <>
      <div style={{ padding: "1rem", textAlign: "right" }}>
        <Button
          icon={theme === "light" ? "pi pi-sun" : "pi pi-moon"}
          onClick={() => toggleTheme()}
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