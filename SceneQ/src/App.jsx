import React from "react";
import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import { CityProvider } from "./context/CityContext";
import { PassesProvider } from "./context/PassesContext";
import Home from "./pages/Home";

function App() {
  return (
    <AuthProvider>
      <CityProvider>
        <PassesProvider>
          <Home />
        </PassesProvider>
      </CityProvider>
    </AuthProvider>
  );
}

export default App;
