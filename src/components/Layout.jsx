import { useEffect, useState } from "react";
import { nav } from "../data/content.js";

const read = (key, fallback) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* sin almacenamiento disponible */
  }
};

function A11yToolbar() {
  const [size, setSize] = useState(() => read("gd-size", "0"));
  const [contrast, setContrast] = useState(() => read("gd-contrast", "0"));

  useEffect(() => {
    document.documentElement.dataset.size = size;
    write("gd-size", size);
  }, [size]);

  useEffect(() => {
    document.documentElement.dataset.contrast = contrast;
    write("gd-contrast", contrast);
  }, [contrast]);

  return (
    <div className="a11y" role="group" aria-label="Opciones de accesibilidad">
      <div className="container a11y-row">
        <span className="a11y-label">Accesibilidad:</span>
        <button
          type="button"
          onClick={() => setSize("0")}
          aria-pressed={size === "0"}
          aria-label="Tamaño de texto normal"
        >
          A
        </button>
        <button
          type="button"
          onClick={() => setSize("1")}
          aria-pressed={size === "1"}
          aria-label="Texto grande"
        >
          A+
        </button>
        <button
          type="button"
          onClick={() => setSize("2")}
          aria-pressed={size === "2"}
          aria-label="Texto muy grande"
        >
          A++
        </button>
        <button
          type="button"
          onClick={() => setContrast(contrast === "1" ? "0" : "1")}
          aria-pressed={contrast === "1"}
        >
          Alto contraste
        </button>
      </div>
    </div>
  );
}

export function Header({ route }) {
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [route]);

  return (
    <header className="site-header">
      <A11yToolbar />
      <div className="container bar">
        <a className="brand" href="#/">
          <span aria-hidden="true">🎮</span> GameDev<span>USCO</span>
        </a>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
        <nav id="main-nav" aria-label="Principal" className={open ? "open" : ""}>
          <ul>
            {nav.map((n) => (
              <li key={n.path}>
                <a
                  href={"#" + n.path}
                  aria-current={route === n.path ? "page" : undefined}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          <strong>Diplomado en Docencia Universitaria</strong> · Diseño de
          escenario innovador
        </p>
        <p>
          Proyecto académico · Ingeniería de Software · Universidad
          Surcolombiana
        </p>
        <p>
          Autor: <strong>Daniel Ricardo Oyola Alvarez</strong>, ingeniero de
          software ·{" "}
          <a
            href="https://github.com/PyDaDev/gamedev-usco"
            target="_blank"
            rel="noopener noreferrer"
          >
            Código en GitHub
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </p>
        <p className="small">
          Hecho con React + Vite · Diseñado con criterios de accesibilidad
          (WCAG) y Diseño Universal para el Aprendizaje.
        </p>
      </div>
    </footer>
  );
}