import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Header() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <header>
      <h1>Where in the world?</h1>
      <button onClick={toggleTheme} className="theme-toggle">
        <span className="icon">
          {darkMode ? (
            // Lune pleine (Dark mode activé → Light mode)
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"   // rempli quand darkMode
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path>
            </svg>
          ) : (
            // Lune contour (Light mode activé → Dark mode)
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"          // contour seulement
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path>
            </svg>
          )}
        </span>
        <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
      </button>
    </header>
  );
}
