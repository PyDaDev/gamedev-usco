import { StageArt } from "../components/Art.jsx";
import RunnerGame from "../components/RunnerGame.jsx";
import { rubric, stageOrder, stages } from "../data/content.js";

function Rubric() {
  const total = rubric.reduce((a, r) => a + r.peso, 0);
  return (
    <section className="section container" aria-labelledby="rubrica">
      <h2 id="rubrica">Evaluación: rúbrica del proyecto final</h2>
      <div
        className="table-wrap"
        tabIndex={0}
        role="region"
        aria-label="Tabla de rúbrica, desplazable horizontalmente"
      >
        <table>
          <caption className="sr-only">
            Criterios de evaluación y su peso porcentual
          </caption>
          <thead>
            <tr>
              <th scope="col">Criterio</th>
              <th scope="col">Qué se valora</th>
              <th scope="col">Peso</th>
            </tr>
          </thead>
          <tbody>
            {rubric.map((r) => (
              <tr key={r.criterio}>
                <th scope="row">{r.criterio}</th>
                <td>{r.descripcion}</td>
                <td>{r.peso}%</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={2}>
                Total
              </th>
              <td>{total}%</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="small">
        Se complementa con autoevaluación y coevaluación del trabajo en equipo.
      </p>
    </section>
  );
}

export default function Stage({ stageKey }) {
  const s = stages[stageKey];
  const idx = stageOrder.indexOf(stageKey);
  const prev = idx > 0 ? stages[stageOrder[idx - 1]] : null;
  const next = idx < stageOrder.length - 1 ? stages[stageOrder[idx + 1]] : null;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="kicker">
              Fase {idx + 1} de 3 · {s.duration}
            </p>
            <h1>{s.title}</h1>
            <p className="lead">{s.summary}</p>
            <div className="objective">
              <h2>Objetivo de la fase</h2>
              <p>{s.objective}</p>
            </div>
          </div>
          <StageArt kind={stageKey} />
        </div>
      </section>

      {stageKey === "inicio" && (
        <section className="section container" aria-labelledby="juega">
          <h2 id="juega">Juega ahora: Press Start</h2>
          <p className="section-lead">
            Esta es la primera actividad de la fase en versión digital. Juega dos
            o tres minutos y luego desmonta el juego con el marco MDA.
          </p>
          <RunnerGame />
        </section>
      )}

      <section className="section container" aria-labelledby="actividades">
        <h2 id="actividades">Actividades</h2>
        <ol className="activities">
          {s.activities.map((a) => (
            <li className="card" key={a.title}>
              <div className="meta">
                <span className="chip">{a.when}</span>
                <span className="chip alt">{a.mode}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              {a.steps && (
                <ul>
                  {a.steps.map((st) => (
                    <li key={st}>{st}</li>
                  ))}
                </ul>
              )}
              {a.tools?.length > 0 && (
                <p className="small">
                  <strong>Herramientas:</strong> {a.tools.join(" · ")}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="section container" aria-labelledby="evidencias">
        <h2 id="evidencias">Evidencias de aprendizaje</h2>
        <ul className="outcomes">
          {s.evidence.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      {stageKey === "cierre" && <Rubric />}

      <nav className="container pager" aria-label="Navegación entre fases">
        {prev ? (
          <a className="btn" href={`#/${stageOrder[idx - 1]}`}>
            ← {prev.title.split(":")[0]}
          </a>
        ) : (
          <a className="btn" href="#/">
            ← Presentación
          </a>
        )}
        {next ? (
          <a className="btn primary" href={`#/${stageOrder[idx + 1]}`}>
            {next.title.split(":")[0]} →
          </a>
        ) : (
          <a className="btn primary" href="#/recursos">
            Ver recursos →
          </a>
        )}
      </nav>
    </>
  );
}