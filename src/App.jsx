import { useEffect } from "react";
import useHashRoute from "./hooks/useHashRoute.js";
import { Header, Footer } from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Stage from "./pages/Stage.jsx";
import Resources from "./pages/Resources.jsx";
import { nav, siteTitle } from "./data/content.js";

export default function App() {
  const route = useHashRoute();
  const current = nav.find((n) => n.path === route) ?? nav[0];

  useEffect(() => {
    document.title =
      current.path === "/" ? siteTitle : `${current.label} · ${siteTitle}`;
  }, [current]);

  let page;
  switch (route) {
    case "/inicio":
      page = <Stage stageKey="inicio" />;
      break;
    case "/desarrollo":
      page = <Stage stageKey="desarrollo" />;
      break;
    case "/cierre":
      page = <Stage stageKey="cierre" />;
      break;
    case "/recursos":
      page = <Resources />;
      break;
    default:
      page = <Home />;
  }

  const skip = (e) => {
    e.preventDefault(); // evita que el hash cambie la ruta
    document.getElementById("main")?.focus();
  };

  return (
    <>
      <a className="skip-link" href="#main" onClick={skip}>
        Saltar al contenido principal
      </a>
      <Header route={current.path} />
      <main id="main" tabIndex={-1}>
        {page}
      </main>
      <Footer />
    </>
  );
}