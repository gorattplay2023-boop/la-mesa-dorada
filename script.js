// ===== Datos de productos =====
const productos = {
    1: { nombre: 'Pasta Alfredo', precio: 180, imagen: 'imagenes/pla1.png' },
    2: { nombre: 'Ensalada César', precio: 120, imagen: 'imagenes/pla2.png' },
    3: { nombre: 'Pizza Artesanal', precio: 220, imagen: 'imagenes/pla3.png' },
    4: { nombre: 'Filete a la Parrilla', precio: 280, imagen: 'imagenes/pla4.png' },
    5: { nombre: 'Tacos Gourmet', precio: 150, imagen: 'imagenes/pla1.png' },
    6: { nombre: 'Sopa de Tortilla', precio: 110, imagen: 'imagenes/pla2.png' },
    7: { nombre: 'Hamburguesa Gourmet', precio: 190, imagen: 'imagenes/pla3.png' },
    8: { nombre: 'Risotto de Hongos', precio: 210, imagen: 'imagenes/pla4.png' },
    9: { nombre: 'Camarones al Ajillo', precio: 260, imagen: 'imagenes/pla1.png' },
    10: { nombre: 'Costillas BBQ', precio: 240, imagen: 'imagenes/pla2.png' },
    11: { nombre: 'Lasaña de la Casa', precio: 200, imagen: 'imagenes/pla3.png' },
    12: { nombre: 'Ceviche de Pescado', precio: 230, imagen: 'imagenes/pla4.png' },
};

const CARRITO_STORAGE_KEY = 'la-mesa-dorada-carrito';

function cargarCarrito() {
    try {
        const guardado = localStorage.getItem(CARRITO_STORAGE_KEY);
        return guardado ? JSON.parse(guardado) : {};
    } catch (error) {
        return {};
    }
}

let carrito = cargarCarrito();

function guardarCarrito() {
    localStorage.setItem(CARRITO_STORAGE_KEY, JSON.stringify(carrito));
}

function agregarAlCarrito(id) {
    if (!productos[id]) return;
    carrito[id] = (carrito[id] || 0) + 1;
    guardarCarrito();
    renderizarCarrito();
}

function quitarUnoDelCarrito(id) {
    if (!carrito[id]) return;
    carrito[id] -= 1;
    if (carrito[id] <= 0) delete carrito[id];
    guardarCarrito();
    renderizarCarrito();
}

function eliminarDelCarrito(id) {
    delete carrito[id];
    guardarCarrito();
    renderizarCarrito();
}

function vaciarCarrito() {
    carrito = {};
    guardarCarrito();
    renderizarCarrito();
}

function renderizarCarrito() {
    const cuerpo = document.getElementById('carrito-body');
    const totalEl = document.getElementById('carrito-total');
    const contador = document.getElementById('contador-carrito');
    const mensajeVacio = document.getElementById('carrito-vacio-msg');
    const tabla = document.getElementById('lista-carrito');

    if (!cuerpo) return;

    cuerpo.innerHTML = '';
    let total = 0;
    let cantidadItems = 0;
    const ids = Object.keys(carrito);

    ids.forEach((id) => {
        const producto = productos[id];
        const cantidad = carrito[id];
        if (!producto) return;

        const subtotal = producto.precio * cantidad;
        total += subtotal;
        cantidadItems += cantidad;

        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td><img src="${producto.imagen}" alt="${producto.nombre}"></td>
            <td>${producto.nombre}</td>
            <td>$${producto.precio}</td>
            <td>
                <button type="button" class="borrar" data-accion="restar" data-id="${id}">-</button>
                ${cantidad}
                <button type="button" class="borrar" data-accion="sumar" data-id="${id}">+</button>
            </td>
            <td>$${subtotal}</td>
            <td><button type="button" class="borrar" data-accion="eliminar" data-id="${id}">x</button></td>
        `;
        cuerpo.appendChild(fila);
    });

    totalEl.textContent = `$${total}`;
    contador.textContent = cantidadItems;

    if (ids.length === 0) {
        tabla.style.display = 'none';
        mensajeVacio.style.display = 'block';
    } else {
        tabla.style.display = 'table';
        mensajeVacio.style.display = 'none';
    }
}

document.addEventListener('click', (evento) => {
    const enlaceAgregar = evento.target.closest('.agregar-carrito');
    if (enlaceAgregar) {
        evento.preventDefault();
        const id = enlaceAgregar.dataset.id;
        agregarAlCarrito(id);
        return;
    }

    const botonCarrito = evento.target.closest('[data-accion]');
    if (botonCarrito) {
        const id = botonCarrito.dataset.id;
        const accion = botonCarrito.dataset.accion;
        if (accion === 'sumar') agregarAlCarrito(id);
        if (accion === 'restar') quitarUnoDelCarrito(id);
        if (accion === 'eliminar') eliminarDelCarrito(id);
        return;
    }

    const botonVaciar = evento.target.closest('#vaciar-carrito');
    if (botonVaciar) {
        evento.preventDefault();
        vaciarCarrito();
    }
});

// ===== Cargar más productos =====
const botonCargarMas = document.getElementById('load-more');
if (botonCargarMas) {
    botonCargarMas.addEventListener('click', () => {
        const ocultos = document.querySelectorAll('.box.oculto');
        ocultos.forEach((caja) => caja.classList.remove('oculto'));
        botonCargarMas.classList.add('oculto');
    });
}

// ===== Formulario de contacto =====
const formContacto = document.getElementById('form-contacto');
if (formContacto) {
    formContacto.addEventListener('submit', (evento) => {
        evento.preventDefault();
        const mensajeEl = document.getElementById('form-confirmacion');
        mensajeEl.textContent = '¡Gracias! Tu mensaje fue enviado, te contactaremos pronto.';
        formContacto.reset();
        setTimeout(() => {
            mensajeEl.textContent = '';
        }, 5000);
    });
}

// ===== Inicialización =====
renderizarCarrito();
