import { useEffect, useState } from "react";
import "./BackToTop.scss";
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [randomIcon, setRandomIcon] = useState(1);

  useEffect(() => {
    const id = Math.floor(Math.random() * 1025) + 1;
    setRandomIcon(id);

    const handleScroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${randomIcon}.png`}
        alt="Back to top"
      />
    </button>
  );
}
