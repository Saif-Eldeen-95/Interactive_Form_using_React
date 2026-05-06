
import FormExample from "./components/NewForm";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styling/App.css";
import { useState, useEffect } from "react";
import ThemeContext from "./context/ThemeContext";

function App() {
  const [theme , setTheme] = useState('light');
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
        <FormExample />
    </ThemeContext.Provider>
  );
}

export default App;