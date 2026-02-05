import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

// Créer la racine de l'application React en sélectionnant l'élément 'root' du HTML
const root = ReactDOM.createRoot(document.getElementById("root"));

// Rendre le composant App dans l'élément racine
// React.StrictMode est un outil pour mettre en évidence les problèmes potentiels dans une application
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
