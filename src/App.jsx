// src/App.jsx
import { ThemeProvider } from "./context/ThemeContext.jsx";
import ContentArea from "./components/ContentArea.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <div className="app-container">
        <ThemeToggle />
        <ContentArea />

        {/* simulate deep nesting */}
        <div style={{ marginTop: "50px" }}>
          <DeeplyNestedComponent />
        </div>
      </div>
    </ThemeProvider>
  );
}

function DeeplyNestedComponent() {
  return (
    <div>
      <ThemeToggle />
    </div>
  );
}
