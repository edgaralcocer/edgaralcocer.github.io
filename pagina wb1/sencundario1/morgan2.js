const companeros = [
  {
    nombre: "Andres Caballero",
    linkedin: "https://www.linkedin.com",
    paginaWeb: "https://ejemplo.com",
    destacada: false
  },
  {
    nombre: "Emely Mirella Anccari Lopez",
    linkedin: "https://www.linkedin.com",
    paginaWeb: "https://ejemplo.com",
    destacada: false
  },
  {
    nombre: "José Manuel Alviar",
    linkedin: "https://www.linkedin.com",
    paginaWeb: "https://ejemplo.com",
    destacada: false
  },
  {
    nombre: "Juan Gabriel Huanaco Quispe",
    linkedin: "https://www.linkedin.com",
    paginaWeb: "https://ejemplo.com",
    destacada: false
  },
  {
    nombre: "Rodrigo Raúl Estefano Espinoza Concha",
    linkedin: "https://www.linkedin.com",
    paginaWeb: "https://ejemplo.com",
    destacada: true
  },
  {
    nombre: "Sebastian Andre Ochoa Ortiz",
    linkedin: "https://www.linkedin.com",
    paginaWeb: "https://ejemplo.com",
    destacada: false
  },
  {
    nombre: "Zeeshan Muhammad Corimanya",
    linkedin: "https://www.linkedin.com",
    paginaWeb: "https://ejemplo.com",
    destacada: false
  },
  {
    nombre: "Bianka Camila Hacha Calienes",
    linkedin: "",
    paginaWeb: "https://ejemplo.com",
    destacada: false
  },
  {
    nombre: "Jorge Manuel Firata Quispe",
    linkedin: "https://www.linkedin.com",
    paginaWeb: "",
    destacada: false
  }
];

const cursos = [
  {
    curso: "INTRODUCCIÓN A COMPUTACIÓN",
    destacada: false,
    docentes: [
      {
        nombre: "Ernesto Cuadros Vargas",
        genero: "m",
        linkedin: "https://www.linkedin.com",
        correo: "ecuadros@ucsp.edu.pe"
      },
      {
        nombre: "Rosmery Violeta Quispe Zavala",
        genero: "f",
        linkedin: "https://www.linkedin.com",
        correo: "rvquispe@ucsp.edu.pe"
      }
    ]
  },
  {
    curso: "FUNDAMENTOS DE PROGRAMACIÓN",
    destacada: true,
    docentes: [
      {
        nombre: "Yessenia Deysi Yari Ramos",
        genero: "f",
        linkedin: "https://www.linkedin.com",
        correo: "ydyari@ucsp.edu.pe"
      }
    ]
  },
  {
    curso: "FUNDAMENTOS MATEMÁTICOS PARA COMPUTACIÓN",
    destacada: false,
    docentes: [
      {
        nombre: "Sabrina Suárez Calcina",
        genero: "f",
        linkedin: "",
        correo: "sgsuarez@ucsp.edu.pe"
      }
    ]
  },
  {
    curso: "INTRODUCCIÓN A LA VIDA UNIVERSITARIA",
    destacada: false,
    docentes: [
      {
        nombre: "Gabriela Ponce Reinoso",
        genero: "f",
        linkedin: "https://www.linkedin.com",
        correo: "gponce@ucsp.edu.pe"
      }
    ]
  },
  {
    curso: "COMUNICACIÓN I",
    destacada: false,
    docentes: [
      {
        nombre: "Angel Rodríguez Cruz",
        genero: "m",
        linkedin: "https://www.linkedin.com",
        correo: "adrodriguez@ucsp.edu.pe"
      }
    ]
  },
  {
    curso: "LÓGICA",
    destacada: false,
    docentes: [
      {
        nombre: "Kristel Gisselle Loayza Cruz",
        genero: "f",
        linkedin: "https://www.linkedin.com",
        correo: "kristel.loayza@ucsp.edu.pe"
      }
    ]
  }
];

function crearAvatarSVG(genero = "m") {
  const cabello =
    genero === "f"
      ? `<path d="M14 23c0-6.5 4.5-11 10-11s10 4.5 10 11v9H14v-9z" fill="#072344"/>`
      : `<path d="M16 20c0-5 3.5-8 8-8s8 3 8 8v2H16v-2z" fill="#072344"/>`;

  return `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      ${cabello}
      <circle cx="24" cy="22" r="7.5" fill="#f3d5c5"/>
      <path d="M12 44c1.5-7.5 6.5-11 12-11s10.5 3.5 12 11" fill="#1885f2"/>
    </svg>
  `;
}

function renderizarCompaneros() {
  const contenedor = document.getElementById("grid-companeros");
  if (!contenedor) return;

  contenedor.innerHTML = companeros
    .map((persona) => {
      const claseDestacada = persona.destacada ? " tarjeta--destacada" : "";

      const btnLinkedin = persona.linkedin
        ? `<a class="btn-pildora btn-claro" href="${persona.linkedin}" target="_blank" rel="noopener noreferrer">
             <span class="icono-in">in</span> LINKEDIN
           </a>`
        : "";

      const btnWeb = persona.paginaWeb
        ? `<a class="btn-pildora btn-borde" href="${persona.paginaWeb}" target="_blank" rel="noopener noreferrer">
             🌐 PÁGINA WEB
           </a>`
        : `<span class="btn-pildora btn-deshabilitado" aria-disabled="true">
             🌐 PÁGINA WEB
           </span>`;

      return `
        <article class="tarjeta${claseDestacada}">
          <h3 class="tarjeta-nombre">${persona.nombre}</h3>
          <div class="botones-fila">
            ${btnLinkedin}
            ${btnWeb}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderizarCursos() {
  const contenedor = document.getElementById("grid-cursos");
  if (!contenedor) return;

  contenedor.innerHTML = cursos
    .map((item) => {
      const claseDestacada = item.destacada ? " tarjeta--destacada" : "";

      const filasDocentes = item.docentes
        .map((docente) => {
          const btnLinkedin = docente.linkedin
            ? `<a class="btn-pildora btn-claro" href="${docente.linkedin}" target="_blank" rel="noopener noreferrer">
                 <span class="icono-in">in</span> LINKEDIN
               </a>`
            : "";

          const btnCorreo = docente.correo
            ? `<a class="btn-pildora btn-borde" href="mailto:${docente.correo}">
                 ✉ ${docente.correo}
               </a>`
            : "";

          return `
            <div class="persona-fila">
              <div class="avatar">${crearAvatarSVG(docente.genero)}</div>
              <div class="persona-info">
                <span class="persona-nombre">${docente.nombre}</span>
                <div class="botones-fila">
                  ${btnLinkedin}
                  ${btnCorreo}
                </div>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <article class="tarjeta${claseDestacada}">
          <h3 class="tarjeta-curso-titulo">${item.curso}</h3>
          <div>${filasDocentes}</div>
        </article>
      `;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarCompaneros();
  renderizarCursos();
});