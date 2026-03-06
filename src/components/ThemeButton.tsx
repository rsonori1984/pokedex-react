import { useState, useEffect } from "react";
import { Button } from "primereact/button";
export default function ToggleTheme() {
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
    <div style={{ padding: "1rem", textAlign: "right" }}>
      <Button
        icon={theme === "light" ? "pi pi-sun" : "pi pi-moon"}
        onClick={() => toggleTheme()}
        rounded
      />
    </div>
  );
}
