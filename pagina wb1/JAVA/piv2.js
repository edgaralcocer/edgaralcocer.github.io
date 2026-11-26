document.addEventListener("DOMContentLoaded", () => {
    const cajas = document.querySelectorAll(".questions__answer");

    cajas.forEach((caja) => {
        const titulo = caja.querySelector(".questions__title");
        const respuesta = caja.querySelector(".questions__show");
        const padding = titulo ? titulo.closest(".questions__padding") : null;
        const flecha = titulo ? titulo.querySelector(".questions__arrow") : null;

        if (!titulo || !respuesta) return;

        // Estado inicial cerrado
        respuesta.hidden = true;
        respuesta.style.display = "none";
        respuesta.style.height = "0px";
        respuesta.style.overflow = "hidden";
        respuesta.style.transition = "height 0.25s ease";

        const alternar = (evento) => {
            if (evento.type === "keydown" && evento.key !== "Enter" && evento.key !== " ") {
                return;
            }
            if (evento.type === "keydown") {
                evento.preventDefault();
            }

            const estaAbierto = titulo.getAttribute("aria-expanded") === "true";

            if (estaAbierto) {
                respuesta.style.height = "0px";
                titulo.setAttribute("aria-expanded", "false");
                if (padding) padding.classList.remove("questions__padding--add");
                if (flecha) flecha.classList.remove("questions__arrow--rotate");

                setTimeout(() => {
                    if (titulo.getAttribute("aria-expanded") === "false") {
                        respuesta.hidden = true;
                        respuesta.style.display = "none";
                    }
                }, 250);
            } else {
                respuesta.hidden = false;
                respuesta.style.display = "block";
                respuesta.style.height = "auto";
                const altoReal = respuesta.scrollHeight;
                respuesta.style.height = "0px";

                requestAnimationFrame(() => {
                    respuesta.style.height = `${altoReal}px`;
                });

                titulo.setAttribute("aria-expanded", "true");
                if (padding) padding.classList.add("questions__padding--add");
                if (flecha) flecha.classList.add("questions__arrow--rotate");
            }
        };

        titulo.addEventListener("click", alternar);
        titulo.addEventListener("keydown", alternar);
    });
});