import { useEffect, useState } from "react";

const getRoute = () => window.location.hash.replace(/^#/, "") || "/";

export default function useHashRoute() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onChange = () => {
      setRoute(getRoute());
      window.scrollTo(0, 0);
      // Mueve el foco al contenido principal (accesibilidad con lector de pantalla)
      document.getElementById("main")?.focus();
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}