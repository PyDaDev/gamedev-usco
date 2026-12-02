import { HeroScene, StageArt } from "../components/Art.jsx";
import {
  course,
  innovationSteps,
  outcomes,
  stageOrder,
  stages,
} from "../data/content.js";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="kicker">
              {course.program} · {course.university}
            </p>
            <h1>{course.name}</h1>
            <p className="lead">{course.pitch}</p>
            <div className="actions">
              <a className="btn primary" href="#/inicio">
                Comenzar la secuencia
              </a>
              <a className="btn" href="#/recursos">
                Ver recursos
              </a>
            </div>
          </div>
          <HeroScene />
        </div>
      </section>

      <section className="section container" aria-labelledby="pasos">
        <h2 id="pasos">Escenario innovador en 6 pasos</h2>
        <p className="section-lead">
          Propuesta de innovación educativa para incorporar la asignatura en la
          malla curricular.
        </p>
        <ol className="steps">
          {innovationSteps.map((s, i) => (
            <li key={s.title}>
              <span className="step-num" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section container" aria-labelledby="resultados">
        <h2 id="resultados">Resultados de aprendizaje</h2>
        <p className="section-lead">Al finalizar la asignatura, el estudiante:</p>
        <ul className="outcomes">
          {outcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>

      <section className="section container" aria-labelledby="secuencia">
        <h2 id="secuencia">La secuencia didáctica</h2>
        <p className="section-lead">Tres fases, dieciséis semanas.</p>
        <div className="cards">
          {stageOrder.map((key, i) => (
            <article className="card stage-card" key={key}>
              <StageArt kind={key} />
              <p className="kicker">Fase {i + 1}</p>
              <h3>
                <a href={`#/${key}`}>{stages[key].title}</a>
              </h3>
              <p>{stages[key].short}</p>
              <p className="small">{stages[key].duration}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section container" aria-labelledby="dua">
        <h2 id="dua">Diseñado para todos</h2>
        <p className="section-lead">
          El sitio y las actividades siguen el Diseño Universal para el
          Aprendizaje: múltiples formas de representación, de expresión y de
          motivación. Usa la barra superior para ajustar el tamaño del texto o
          activar el alto contraste.
        </p>
      </section>
    </>
  );
}