# 🎮 GameDev USCO

Sitio web educativo con la secuencia didáctica de la asignatura **Diseño y Desarrollo de Videojuegos**, propuesta para la malla curricular del programa de **Ingeniería de Software** de la **Universidad Surcolombiana**.

Proyecto desarrollado como producto del **Diplomado en Docencia Universitaria** (actividad: *Diseño de escenario innovador*).

🔗 **Demo:** _agrega aquí la URL de Vercel_

---

## 📖 Sobre el proyecto

La propuesta busca resolver un vacío en la formación: los estudiantes aprenden programación, arquitectura y gestión de proyectos, pero rara vez los integran construyendo un producto interactivo completo. La solución es una asignatura basada en **aprendizaje por proyectos (ABP)** en la que cada equipo diseña, programa, prueba y publica su propio videojuego.

El sitio presenta:

- **Presentación:** visión general, los 6 pasos de la innovación educativa, resultados de aprendizaje y resumen de la secuencia.
- **Inicio:** actividades para captar la atención y activar saberes previos (semanas 1 y 2).
- **Desarrollo:** cinco módulos prácticos con sprints, clase invertida y pair programming (semanas 3 a 12).
- **Cierre:** publicación, Demo Day, post-mortem y rúbrica de evaluación (semanas 13 a 16).
- **Recursos:** biblioteca de enlaces sobre motores, diseño, programación, arte, publicación y accesibilidad, con buscador.

## ✨ Características

- Ilustraciones **pixel art en SVG** creadas en código: ligeras, escalables y sin dependencias externas.
- **Accesibilidad** (WCAG):
  - Enlace para saltar al contenido.
  - Navegación completa por teclado y foco visible.
  - Marcado semántico, `aria-current` y tablas con encabezados asociados.
  - Control de tamaño de texto (A / A+ / A++) y modo de **alto contraste**.
  - Respeto a `prefers-reduced-motion`.
- **Diseño responsivo** pensado primero para celular, con menú colapsable.
- **Solo frontend:** sin backend ni base de datos.
- Enrutamiento por hash (`#/ruta`), por lo que funciona en cualquier hosting estático sin configuración extra.
- Todo el contenido vive en un único archivo de datos, fácil de editar.

## 🛠️ Tecnologías

| Herramienta | Uso |
| --- | --- |
| [React 18](https://react.dev) | Interfaz de usuario |
| [Vite 5](https://vitejs.dev) | Servidor de desarrollo y build |
| CSS puro | Estilos, temas y responsividad |
| [Vercel](https://vercel.com) | Despliegue |

## 🚀 Instalación y uso

Requisitos: [Node.js](https://nodejs.org) 18 o superior.

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU-USUARIO/gamedev-usco.git
cd gamedev-usco

# 2. Instalar dependencias
npm install

# 3. Iniciar en modo desarrollo
npm run dev
```

La app queda disponible en `http://localhost:5173`.

### Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente el build de producción |

## 📁 Estructura

```
gamedev-usco/
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── src/
    ├── App.jsx                 # Rutas y estructura general
    ├── main.jsx                # Punto de entrada
    ├── styles.css              # Estilos, temas y responsividad
    ├── components/
    │   ├── Art.jsx             # Ilustraciones SVG
    │   └── Layout.jsx          # Cabecera, pie y barra de accesibilidad
    ├── data/
    │   └── content.js          # Todo el contenido del sitio
    ├── hooks/
    │   └── useHashRoute.js     # Enrutador por hash
    └── pages/
        ├── Home.jsx
        ├── Stage.jsx           # Inicio, Desarrollo y Cierre
        └── Resources.jsx
```

## ✏️ Personalizar el contenido

Casi todo el texto está en [`src/data/content.js`](src/data/content.js):

- `innovationSteps`: los 6 pasos de la innovación educativa.
- `outcomes`: resultados de aprendizaje.
- `stages`: actividades, duración y evidencias de cada fase.
- `rubric`: criterios y pesos de evaluación.
- `resources`: enlaces de la página de recursos.

Para cambiar los colores, edita las variables CSS al inicio de `src/styles.css`.

## ☁️ Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com](https://vercel.com), elige **Add New → Project** e importa el repositorio.
3. Vercel detecta Vite automáticamente. Presiona **Deploy**.

Cada `git push` a la rama `main` genera un nuevo despliegue.

## 🎓 Contexto académico

- **Programa:** Ingeniería de Software
- **Institución:** Universidad Surcolombiana
- **Marco:** Diplomado en Docencia Universitaria
- **Enfoque pedagógico:** aprendizaje basado en proyectos, clase invertida, gamificación y Diseño Universal para el Aprendizaje (DUA)

## 👤 Autor

**Tu nombre** · [GitHub](https://github.com/TU-USUARIO)

## 📄 Licencia

Proyecto con fines académicos. Se distribuye bajo la licencia [MIT](LICENSE).