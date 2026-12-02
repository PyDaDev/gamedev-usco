import { useCallback, useEffect, useRef, useState } from "react";
import "../game.css";

/* ===== Constantes del juego ===== */
const W = 560;
const H = 240;
const GROUND = 190;
const PLAYER = { x: 60, w: 28, h: 36 };
const FLOOR_Y = GROUND - PLAYER.h;
const GRAVITY = 1900;
const JUMP = -640;
const STARS = [
  [30, 30], [110, 70], [200, 25], [290, 60], [370, 35],
  [450, 80], [520, 40], [60, 120], [330, 110], [480, 130],
];

/* ===== Utilidades ===== */
function readBest() {
  try {
    return Number(localStorage.getItem("gd-best") || 0);
  } catch {
    return 0;
  }
}

function writeBest(value) {
  try {
    localStorage.setItem("gd-best", String(value));
  } catch {
    /* sin almacenamiento disponible */
  }
}

function palette() {
  const highContrast = document.documentElement.dataset.contrast === "1";
  return highContrast
    ? {
        sky1: "#000", sky2: "#000", far: "#222", star: "#fff",
        ground: "#fff", groundTop: "#ffe600", tile: "#000",
        hat: "#ffe600", skin: "#fff", pupil: "#000", player: "#fff", legs: "#fff",
        bug: "#ffe600", eye: "#000", bugPupil: "#fff",
        coin: "#00e5ff", coinStroke: "#fff",
      }
    : {
        sky1: "#1b1450", sky2: "#7a5cd6", far: "#3a2a8c", star: "#fff",
        ground: "#5a3b2e", groundTop: "#5ed36b", tile: "rgba(0,0,0,.25)",
        hat: "#ff5d73", skin: "#ffd0a6", pupil: "#1a1033", player: "#4aa3ff", legs: "#2d2a6e",
        bug: "#ff5d73", eye: "#fff", bugPupil: "#1a1033",
        coin: "#ffd447", coinStroke: "#b8860b",
      };
}

const overlaps = (a, b) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

/* ===== Lógica del juego ===== */
function newState(easy) {
  return {
    y: FLOOR_Y,
    vy: 0,
    obstacles: [],
    coins: [],
    t: 0,
    dist: 0,
    speed: easy ? 200 : 260,
    spawn: 1.2,
    coinSpawn: 1.8,
    coinsGot: 0,
  };
}

const scoreOf = (s) => Math.floor(s.dist / 25) + s.coinsGot * 10;

function jumpPlayer(s) {
  if (s.y >= FLOOR_Y - 0.5) s.vy = JUMP;
}

// Avanza la simulación. Devuelve "over" si el jugador choca con un bug.
function step(s, dt, easy) {
  s.t += dt;
  s.speed = Math.min(s.speed + (easy ? 4 : 7) * dt, easy ? 360 : 560);
  s.dist += s.speed * dt;

  // Física del jugador
  s.vy += GRAVITY * dt;
  s.y += s.vy * dt;
  if (s.y >= FLOOR_Y) {
    s.y = FLOOR_Y;
    s.vy = 0;
  }

  // Aparición de obstáculos
  s.spawn -= dt;
  if (s.spawn <= 0) {
    const tall = Math.random() < 0.35;
    s.obstacles.push({ x: W + 20, w: tall ? 26 : 30, h: tall ? 44 : 28 });
    s.spawn = (easy ? 1.3 : 0.9) + Math.random() * (easy ? 1.3 : 1.1);
  }

  // Aparición de monedas (de a tres, bajas o en el aire)
  s.coinSpawn -= dt;
  if (s.coinSpawn <= 0) {
    const high = Math.random() < 0.6;
    for (let i = 0; i < 3; i++) {
      s.coins.push({ x: W + 20 + i * 32, y: GROUND - (high ? 95 : 22) });
    }
    s.coinSpawn = 1.6 + Math.random() * 2;
  }

  // Movimiento y limpieza
  const dx = s.speed * dt;
  s.obstacles.forEach((o) => (o.x -= dx));
  s.coins.forEach((c) => (c.x -= dx));
  s.obstacles = s.obstacles.filter((o) => o.x + o.w > -10);
  s.coins = s.coins.filter((c) => c.x > -20);

  // Colisiones (con un margen de tolerancia)
  const me = { x: PLAYER.x + 4, y: s.y + 4, w: PLAYER.w - 8, h: PLAYER.h - 6 };

  s.coins = s.coins.filter((c) => {
    if (overlaps(me, { x: c.x - 10, y: c.y - 10, w: 20, h: 20 })) {
      s.coinsGot += 1;
      return false;
    }
    return true;
  });

  for (const o of s.obstacles) {
    if (overlaps(me, { x: o.x + 3, y: GROUND - o.h, w: o.w - 6, h: o.h })) {
      return "over";
    }
  }
  return null;
}

function draw(ctx, s) {
  const p = palette();

  // Cielo
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, p.sky1);
  g.addColorStop(1, p.sky2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Estrellas (parallax lento)
  ctx.fillStyle = p.star;
  for (const [x, y] of STARS) {
    const sx = (((x - s.dist * 0.05) % W) + W) % W;
    ctx.fillRect(sx, y, 3, 3);
  }

  // Montañas
  ctx.fillStyle = p.far;
  const mo = (s.dist * 0.2) % 280;
  ctx.beginPath();
  for (let i = -1; i < 4; i++) {
    const bx = i * 280 - mo;
    ctx.moveTo(bx, GROUND);
    ctx.lineTo(bx + 100, 100);
    ctx.lineTo(bx + 200, GROUND);
  }
  ctx.fill();

  // Suelo
  ctx.fillStyle = p.ground;
  ctx.fillRect(0, GROUND, W, H - GROUND);
  ctx.fillStyle = p.groundTop;
  ctx.fillRect(0, GROUND, W, 8);
  ctx.fillStyle = p.tile;
  const off = s.dist % 56;
  for (let x = -off; x < W; x += 56) {
    ctx.fillRect(x, GROUND + 14, 4, H - GROUND - 14);
  }

  // Monedas
  for (const c of s.coins) {
    ctx.beginPath();
    ctx.arc(c.x, c.y, 10, 0, Math.PI * 2);
    ctx.fillStyle = p.coin;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = p.coinStroke;
    ctx.stroke();
  }

  // Bugs (obstáculos)
  for (const o of s.obstacles) {
    const top = GROUND - o.h;
    ctx.fillStyle = p.bug;
    ctx.fillRect(o.x, top + 8, o.w, o.h - 8);
    ctx.fillRect(o.x + 4, top, o.w - 8, 8);
    ctx.fillRect(o.x + 6, top - 6, 2, 6);
    ctx.fillRect(o.x + o.w - 8, top - 6, 2, 6);
    ctx.fillStyle = p.eye;
    ctx.fillRect(o.x + 5, top + 12, 6, 6);
    ctx.fillRect(o.x + o.w - 11, top + 12, 6, 6);
    ctx.fillStyle = p.bugPupil;
    ctx.fillRect(o.x + 7, top + 14, 3, 3);
    ctx.fillRect(o.x + o.w - 9, top + 14, 3, 3);
  }

  // Jugador (pixel art con animación de piernas)
  const px = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(PLAYER.x + x * 4, s.y + y * 4, w * 4, h * 4);
  };
  const air = s.y < FLOOR_Y - 0.5;
  const f = Math.floor(s.t * 10) % 2;
  px(1, 0, 5, 1, p.hat);
  px(0, 1, 7, 1, p.hat);
  px(1, 2, 5, 2, p.skin);
  px(2, 2, 1, 1, p.pupil);
  px(4, 2, 1, 1, p.pupil);
  px(0, 4, 7, 3, p.player);
  px(1, 7, 2, air || f ? 2 : 1, p.legs);
  px(4, 7, 2, air || !f ? 2 : 1, p.legs);
}

/* ===== Componente ===== */
export default function RunnerGame() {
  const canvasRef = useRef(null);
  const stateRef = useRef(newState(false));
  const statusRef = useRef("idle");
  const easyRef = useRef(false);

  const [status, setStatus] = useState("idle"); // idle | running | paused | over
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [best, setBest] = useState(readBest);
  const bestRef = useRef(best);
  const [easy, setEasy] = useState(false);
  const [announce, setAnnounce] = useState("");

  const go = useCallback((next) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const start = useCallback(() => {
    stateRef.current = newState(easyRef.current);
    setScore(0);
    setCoins(0);
    setAnnounce("Juego iniciado.");
    go("running");
    canvasRef.current?.focus({ preventScroll: true });
  }, [go]);

  const togglePause = useCallback(() => {
    if (statusRef.current === "running") {
      go("paused");
      setAnnounce("Juego en pausa.");
    } else if (statusRef.current === "paused") {
      go("running");
      setAnnounce("Juego reanudado.");
      canvasRef.current?.focus({ preventScroll: true });
    }
  }, [go]);

  const jump = useCallback(() => {
    if (statusRef.current === "running") jumpPlayer(stateRef.current);
  }, []);

  // Acción principal: saltar, iniciar o reanudar según el estado
  const act = useCallback(() => {
    const st = statusRef.current;
    if (st === "running") jumpPlayer(stateRef.current);
    else if (st === "paused") togglePause();
    else start();
  }, [start, togglePause]);

  const finish = useCallback(
    (s) => {
      const finalScore = scoreOf(s);
      go("over");
      setScore(finalScore);
      let msg = `Fin del juego. Obtuviste ${finalScore} puntos.`;
      if (finalScore > bestRef.current) {
        bestRef.current = finalScore;
        writeBest(finalScore);
        setBest(finalScore);
        msg += " ¡Nuevo récord!";
      }
      setAnnounce(msg);
    },
    [go]
  );

  // Bucle principal del juego
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    let last = performance.now();
    let lastScore = -1;
    let lastCoins = -1;

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      const s = stateRef.current;

      if (statusRef.current === "running") {
        const result = step(s, dt, easyRef.current);
        const sc = scoreOf(s);
        if (sc !== lastScore) {
          lastScore = sc;
          setScore(sc);
        }
        if (s.coinsGot !== lastCoins) {
          lastCoins = s.coinsGot;
          setCoins(s.coinsGot);
        }
        if (result === "over") finish(s);
      }

      draw(ctx, s);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Pausa automática si se cambia de pestaña
    const onVisibility = () => {
      if (document.hidden && statusRef.current === "running") go("paused");
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [finish, go]);

  const onKeyDown = (e) => {
    const k = e.key;
    if (k === " " || k === "ArrowUp" || k === "w" || k === "W") {
      e.preventDefault();
      act();
    } else if (k === "p" || k === "P" || k === "Escape") {
      e.preventDefault();
      togglePause();
    }
  };

  const onEasyChange = (e) => {
    const value = e.target.checked;
    setEasy(value);
    easyRef.current = value;
    stateRef.current = newState(value);
    setScore(0);
    setCoins(0);
    go("idle");
    setAnnounce(value ? "Modo relajado activado." : "Modo relajado desactivado.");
  };

  return (
    <div className="game">
      <p className="game-hud">
        <span>
          Puntos: <b>{score}</b>
        </span>
        <span>
          Monedas: <b>{coins}</b>
        </span>
        <span>
          Récord: <b>{best}</b>
        </span>
      </p>

      <div className="game-stage">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="application"
          aria-label="Runner del Debugger. Con este elemento enfocado, pulsa Espacio o la flecha arriba para saltar y P para pausar. También puedes usar los botones debajo."
          onKeyDown={onKeyDown}
          onPointerDown={jump}
        />

        {status !== "running" && (
          <div className="game-overlay">
            {status === "idle" && (
              <>
                <h3>Runner del Debugger</h3>
                <p>Salta sobre los bugs 🐛 y recolecta monedas.</p>
                <button type="button" className="btn primary" onClick={start}>
                  Jugar
                </button>
              </>
            )}
            {status === "paused" && (
              <>
                <h3>Pausa</h3>
                <button type="button" className="btn primary" onClick={togglePause}>
                  Continuar
                </button>
              </>
            )}
            {status === "over" && (
              <>
                <h3>¡Bug encontrado!</h3>
                <p>
                  Puntos: {score} · Récord: {best}
                </p>
                <button type="button" className="btn primary" onClick={start}>
                  Jugar de nuevo
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="game-controls">
        <button type="button" className="btn primary jump-btn" onClick={act}>
          {status === "running" ? "Saltar ⬆" : status === "paused" ? "Continuar" : "Jugar"}
        </button>
        <button
          type="button"
          className="btn"
          onClick={togglePause}
          disabled={status === "idle" || status === "over"}
        >
          {status === "paused" ? "Continuar" : "Pausar"}
        </button>
        <label className="toggle">
          <input type="checkbox" checked={easy} onChange={onEasyChange} />
          Modo relajado (más lento)
        </label>
      </div>

      <p className="small">
        Controles: <kbd>Espacio</kbd> o <kbd>↑</kbd> para saltar, <kbd>P</kbd> para
        pausar. En el celular, toca el juego o el botón Saltar.
      </p>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>

      <div className="mda">
        <h3>Desmonta el juego con MDA</h3>
        <p>Después de jugar, completa en parejas:</p>
        <ul>
          <li>
            <strong>Mecánicas:</strong> saltar, recolectar monedas y colisionar con
            obstáculos.
          </li>
          <li>
            <strong>Dinámicas:</strong> el ritmo se acelera con el tiempo y las
            monedas en el aire invitan a arriesgarse.
          </li>
          <li>
            <strong>Estéticas:</strong> desafío, tensión y deseo de superar tu
            récord.
          </li>
        </ul>
        <p>
          <strong>Pregunta para el debate:</strong> el modo relajado solo cambia la
          velocidad. ¿Qué otras decisiones de diseño harían el juego más accesible?
        </p>
      </div>
    </div>
  );
}