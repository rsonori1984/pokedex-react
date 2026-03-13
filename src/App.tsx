import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PokemonDetails from "./pages/PokemonDetails";
import BackToTop from "./components/BackToTop";
import ToggleTheme from "./components/ThemeButton";
import Weather from "./components/Weather";

function App() {
  return (
    <>
      <header>
        <Weather />
        <ToggleTheme />
      </header>
      {
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pokemon/:name" element={<PokemonDetails />} />
          </Routes>
        </BrowserRouter>
      }
      <BackToTop />
    </>
  );
}

export default App;
