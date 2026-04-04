import React from "react";
import ReactDOM from "react-dom/client";
import App from "./containers/App/App.tsx";
import { HashRouter } from "react-router-dom"; // Use HashRouter for GitHub Pages to handle routing correctly

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter> {/* no basename needed for HashRouter, it will handle routing based on the hash portion of the URL */}
      <App />
    </HashRouter>
  </React.StrictMode>,
);
