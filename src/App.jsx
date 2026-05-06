
import FormExample from "./components/NewForm";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styling/App.css";
import { useState } from "react";
import ThemeContext from "./context/ThemeContext";

function App() {
  const [theme , setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
        <FormExample />
    </ThemeContext.Provider>
  );
}

export default App;