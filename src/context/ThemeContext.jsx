// src/context/ThemeContext.jsx
import { createContext, useState, useMemo } from "react";

// Initial value acts as a safety net when Context is accidentally consumed outside a provider
export const ThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // Toggle function
  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  /**
   * Memoized context value:
   * Prevents unnecessary re-renders for components
   * that consume the context but don't depend on changing values.
   */
  const themeContextValue = useMemo(() => {
    return { theme, toggleTheme };
  }, [theme]);

  return (
    <ThemeContext.Provider value={themeContextValue}>
      {children}
    </ThemeContext.Provider>
  );
}
