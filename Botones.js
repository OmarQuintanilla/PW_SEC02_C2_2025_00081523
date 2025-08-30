// Cambiar título del header
function cambiarTitulo() {
    document.getElementById("main-title").innerText = "HTML & CSS: Curso práctico avanzado";
}

// Cambiar orden de ciudades (fila <-> columna)
function cambiarOrden() {
    let cities = document.getElementById("cities");
    if (cities.style.flexDirection === "column") {
        cities.style.flexDirection = "row";
    } else {
        cities.style.flexDirection = "column";
    }
}

// Cambiar colores de títulos y textos
function cambiarColores() {
    let sections = document.querySelectorAll(".city h3, .city p");
for (let el of sections) {
    if (el.style.color === "crimson") {
        el.style.color = "#333";
    } else {
        el.style.color = "crimson";
    }
}
}

// Agregar imagen en el footer
function agregarImagen() {
    let footer = document.getElementById("footer");
    if (!document.getElementById("footer-img")) {
        let img = document.createElement("img");
        img.id = "footer-img";
        img.src = "https://th.bing.com/th/id/R.22af1f1e6be54386006b2430bd88db9c?rik=GqlwP9u8G904qQ&riu=http%3a%2f%2ffc06.deviantart.net%2ffs70%2fi%2f2011%2f335%2ff%2f8%2fhomer_simpson_by_cjanimal-d4huemc.png&ehk=X43o0hhZLInEYyqbinju2xrm7zNHNwf9E1f4CagI610%3d&risl=&pid=ImgRaw&r=0";
        img.alt = "Imagen Footer";
        img.style.width = "23%";    
        img.style.height = "23%"; 
        img.style.marginTop = "1rem";
        img.style.borderRadius = "8px";
        footer.appendChild(img);
    }
}
