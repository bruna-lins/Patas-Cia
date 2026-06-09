import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "primereact/resources/themes/lara-light-green/theme.css"; // 1.1: tema visual (paleta verde, parecido com o design)
import "primereact/resources/primereact.min.css"; // 1.2: CSS-base de todos os componentes (Button, Card, etc.)
import "primeicons/primeicons.css"; // 1.3: fonte de ícones (ex: <i className="pi pi-heart" />)
import "primeflex/primeflex.css"; // 1.4: utilitários de layout (flex, grid, espaçamentos, ex: "flex justify-content-between")

import "./index.css";
import App from "./App.jsx";

import { PrimeReactProvider } from "primereact/api";

const primeReactConfig = {
  ripple: true,
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PrimeReactProvider value={primeReactConfig}>
      <App />
    </PrimeReactProvider>
  </StrictMode>,
);
