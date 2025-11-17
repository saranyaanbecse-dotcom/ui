// src/components/ContentArea.jsx
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

export default function ContentArea() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`content-area ${theme === "dark" ? "bg-dark" : "bg-light"}`}>
      <h1>{theme === "dark" ? "Dark Mode" : "Light Mode"} Active</h1>
      <p>This area changes its background based on theme context.</p>
    </div>
  );
}
