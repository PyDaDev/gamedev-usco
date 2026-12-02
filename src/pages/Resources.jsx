import { useMemo, useState } from "react";
import { resources } from "../data/content.js";

export default function Resources() {
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return resources;
    return resources
      .map((g) => ({
        ...g,
        items: g.items.filter((i) =>
          `${i.title} ${i.desc} ${g.category}`.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [query]);

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="kicker">Material complementario</p>
          <h1>Recursos</h1>
          <p className="lead">
            Artículos, cursos, herramientas y comunidades para profundizar en el
            diseño y desarrollo de videojuegos.
          </p>
          <div className="search">
            <label htmlFor="buscar">Buscar recursos</label>
            <input
              id="buscar"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej.: Godot, arte, accesibilidad…"
            />
          </div>
        </div>
      </section>

      <section className="section container" aria-live="polite">
        {groups.length === 0 && <p>No se encontraron recursos para esa búsqueda.</p>}
        {groups.map((g) => (
          <div key={g.category} className="res-group">
            <h2>{g.category}</h2>
            <ul className="cards">
              {g.items.map((i) => (
                <li className="card" key={i.url}>
                  <h3>
                    <a href={i.url} target="_blank" rel="noopener noreferrer">
                      {i.title}
                      <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </a>
                  </h3>
                  <p>{i.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}