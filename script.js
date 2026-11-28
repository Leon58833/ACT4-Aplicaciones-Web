const gatos = [
    "images/gato1.jpg",
    "images/gato2.jpg",
    "images/gato3.jpg",
    "images/gato4.jpg",
    "images/gato5.jpg",
    "images/gato6.jpg"
];

const galleryGrid = document.getElementById("galleryGrid");

const newCatsBtn = document.getElementById("newCatsBtn");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const closeLightbox = document.getElementById("closeLightbox");


// MEZCLAR 

function mezclar(lista) {

    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copia[i], copia[j]] = [copia[j], copia[i]];

    }

    return copia;

}


// MOSTRAR LA GALERÍA

function mostrarGatos() {

    galleryGrid.innerHTML = "";

    const gatosAleatorios = mezclar(gatos);

    gatosAleatorios.forEach((ruta, indice) => {

        const tarjeta = document.createElement("button");

        tarjeta.className = "gallery-card";

        tarjeta.type = "button";

        tarjeta.setAttribute(
            "aria-label",
            `Ampliar fotografía de gato ${indice + 1}`
        );


        const imagen = document.createElement("img");

        imagen.src = ruta;

        imagen.alt = `Gato imaginario ${indice + 1}`;

        imagen.loading = "lazy";


        // ELIMINAR TARJETAS CUANDO FALTE UNA IMAGEN

        imagen.addEventListener("error", () => {

            console.warn("No se encontró la imagen:", ruta);

            tarjeta.remove();

        });


        // AMPLIAR FOTOGRAFÍA

        tarjeta.addEventListener("click", () => {

            lightboxImage.src = ruta;

            lightboxCaption.textContent =
                `Felino imaginario ${indice + 1}`;

            lightbox.showModal();

        });


        tarjeta.appendChild(imagen);

        galleryGrid.appendChild(tarjeta);

    });

}


// BOTÓN PARA MEZCLAR 

newCatsBtn.addEventListener("click", mostrarGatos);


// CERRAR VISUALIZADOR

closeLightbox.addEventListener("click", () => {

    lightbox.close();

});


// CERRAR AL HACER CLIC FUERA DE LA IMAGEN

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        lightbox.close();

    }

});


// CARGAR GALERÍA AL INICIAR




mostrarGatos();
