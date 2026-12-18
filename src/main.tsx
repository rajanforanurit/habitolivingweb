import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Home } from "./Home";
import { Privacy } from "./Privacy";
import { Terms } from "./Terms";
import { FooterLinks } from "./FooterLinks";
import "./style.css";

function App() {
  const path = location.pathname.split("/")[1];
  if (path !== "privacy" && path !== "terms") return <Home />;
  return (
    <>
      <header className="wrap">
        <a className="brand" href="/">
          <img src="/assets/mark.svg" alt="" />
          Habito Living
        </a>
      </header>
      {path === "privacy" ? <Privacy /> : <Terms />}
      <footer>
        <div className="wrap">
          <FooterLinks />
          <a href="/">Back home</a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
