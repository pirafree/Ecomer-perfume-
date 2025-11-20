// =======================
//     LOAD MORE
// =======================
let loadMoreBtn = document.querySelector('#load-more');
let currentItem = 8;

loadMoreBtn.onclick = () => {
    let boxes = [...document.querySelectorAll('.box-container .box')];

    for (let i = currentItem; i < currentItem + 4; i++) {
        if (boxes[i]) {
            boxes[i].style.display = 'inline-block';
        }
    }

    currentItem += 4;

    if (currentItem >= boxes.length) {
        loadMoreBtn.style.display = 'none';
    }
};


// =======================
//        CARRITO
// =======================
const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

let carritoArray = [];

cargarEventListeners();

function cargarEventListeners() {
    elementos1.addEventListener('click', comprarElemento);
    carrito.addEventListener('click', eliminarElemento);
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);

    document.addEventListener('DOMContentLoaded', () => {
        carritoArray = JSON.parse(localStorage.getItem('carrito')) || [];
        mostrarCarrito();
    });
}

function comprarElemento(e) {
    e.preventDefault();

    if (e.target.classList.contains('agregar-carrito')) {
        const elemento = e.target.closest('.box');
        leerDatosElemento(elemento);

        alert("✨ Producto añadido al carrito");
    }
}

function leerDatosElemento(elemento) {
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent,
        id: elemento.querySelector('a').getAttribute('data-id'),
        cantidad: 1
    };

    insertarCarrito(infoElemento);
}

function insertarCarrito(elemento) {
    const existe = carritoArray.some(item => item.id === elemento.id);

    if (existe) {
        carritoArray = carritoArray.map(item => {
            if (item.id === elemento.id) {
                item.cantidad++;
            }
            return item;
        });
    } else {
        carritoArray.push(elemento);
    }

    mostrarCarrito();
    guardarLocalStorage();
}

function mostrarCarrito() {
    lista.innerHTML = "";

    carritoArray.forEach(item => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td><img src="${item.imagen}" width="80"></td>
            <td>${item.titulo}</td>
            <td>${item.precio}</td>
            <td>${item.cantidad}</td>
            <td><a href="#" class="borrar-elemento" data-id="${item.id}">X</a></td>
        `;

        lista.appendChild(row);
    });
}

function eliminarElemento(e) {
    if (e.target.classList.contains('borrar-elemento')) {
        const id = e.target.getAttribute('data-id');

        carritoArray = carritoArray.filter(item => item.id !== id);

        mostrarCarrito();
        guardarLocalStorage();
    }
}

function vaciarCarrito() {
    carritoArray = [];
    lista.innerHTML = "";
    localStorage.clear();
}

function guardarLocalStorage() {
    localStorage.setItem('carrito', JSON.stringify(carritoArray));
}
