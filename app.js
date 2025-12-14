// ---------- MESAS ----------
function abrirMesa(n) {
    localStorage.setItem("mesaActual", n);
    window.location.href = "mesa.html";
}

function volver() {
    window.location.href = "mesas.html";
}

// ---------- MENÚ ----------
const menuDefault = [
    { nombre: "Hamburguesa", precio: 12 },
    { nombre: "Pizza", precio: 15 },
    { nombre: "Gaseosa", precio: 5 },
    { nombre: "Cerveza", precio: 7 }
];

let menu = JSON.parse(localStorage.getItem("menu")) || menuDefault;

function guardarMenu() {
    localStorage.setItem("menu", JSON.stringify(menu));
}

function mostrarMenu(filtro = "") {
    const ul = document.getElementById("menu");
    if (!ul) return;

    ul.innerHTML = "";

    menu
        .filter(p => p.nombre.toLowerCase().includes(filtro))
        .forEach((p, i) => {
            const li = document.createElement("li");
            li.innerHTML = `
                ${p.nombre} - S/ ${p.precio}
                <button onclick="eliminarPlato(${i})">X</button>
            `;
            ul.appendChild(li);
        });
}

function agregarPlato() {
    const nombre = document.getElementById("nombrePlato").value;
    const precio = document.getElementById("precioPlato").value;

    if (!nombre || !precio) return;

    menu.push({ nombre, precio });
    guardarMenu();
    mostrarMenu();

    document.getElementById("nombrePlato").value = "";
    document.getElementById("precioPlato").value = "";
}

function eliminarPlato(i) {
    menu.splice(i, 1);
    guardarMenu();
    mostrarMenu();
}

// ---------- BUSCADOR ----------
document.addEventListener("input", e => {
    if (e.target.id === "buscador") {
        mostrarMenu(e.target.value.toLowerCase());
    }
});

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
    const titulo = document.getElementById("tituloMesa");
    if (titulo) {
        titulo.innerText = "Mesa " + localStorage.getItem("mesaActual");
        mostrarMenu();
    }
});
