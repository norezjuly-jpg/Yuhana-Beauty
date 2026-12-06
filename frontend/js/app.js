const API_URL = 'http://localhost:3000';

const listaProductos = document.getElementById('listaProductos');
const buscador = document.getElementById('buscador');
const filtros = document.querySelectorAll('.filtro');

let categoriaSeleccionada = '';
let ultimaConsulta = 0;

// Obtener productos desde la API
async function cargarProductos() {

    const consulta = ++ultimaConsulta;

    try {
        const parametros = new URLSearchParams();

        if (buscador.value.trim()) {
            parametros.set('busqueda', buscador.value.trim());
        }

        if (categoriaSeleccionada) {
            parametros.set('categoria', categoriaSeleccionada);
        }

        const respuesta = await fetch(
            `${API_URL}/productos?${parametros.toString()}`
        );

        if (!respuesta.ok) {
            throw new Error('Error al obtener los productos');
        }

        const productos = await respuesta.json();

        if (consulta === ultimaConsulta) {
            mostrarProductos(productos);
        }

    } catch (error) {

        if (consulta === ultimaConsulta) {
            listaProductos.textContent =
                'No se pudieron cargar los productos.';
        }

        console.error(error);
    }
}

// Mostrar las tarjetas de productos
function mostrarProductos(productos) {

    listaProductos.replaceChildren();

    if (productos.length === 0) {
        listaProductos.textContent =
            'No se encontraron productos.';
        return;
    }

    productos.forEach(producto => {

        const tarjeta = document.createElement('article');
        tarjeta.className = 'producto';

        tarjeta.innerHTML = `
            <img class="producto-imagen" alt="">

            <div class="producto-info">

                <span class="producto-categoria"></span>

                <h3></h3>

                <p class="producto-descripcion"></p>

                <p class="producto-precio"></p>

                <p class="producto-stock"></p>

                <a class="btn-detalles">
                    Ver detalles
                </a>

                <button class="btn-carrito" disabled>
                    Agregar al carrito
                </button>

            </div>
        `;

        const imagen = tarjeta.querySelector('img');

        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;

        imagen.addEventListener('error', () => {
            imagen.hidden = true;
        });

        tarjeta.querySelector('.producto-categoria')
            .textContent = producto.categoria;

        tarjeta.querySelector('h3')
            .textContent = producto.nombre;

        tarjeta.querySelector('.producto-descripcion')
            .textContent = producto.descripcion;

        tarjeta.querySelector('.producto-precio')
            .textContent = `RD$${producto.precio.toFixed(2)}`;

        tarjeta.querySelector('.producto-stock')
            .textContent = producto.stock > 0
                ? `${producto.stock} unidades disponibles`
                : 'Agotado';

        tarjeta.querySelector('.btn-detalles').href =
            `pages/detalle.html?id=${encodeURIComponent(producto._id)}`;

        // Agregar productos al carrito desde el catálogo
        const botonCarrito = tarjeta.querySelector('.btn-carrito');
        botonCarrito.disabled = producto.stock === 0;
        
        if (producto.stock === 0) {
            botonCarrito.textContent = 'Producto agotado';
        }
        
        botonCarrito.addEventListener('click', () => {
            const productoEnCarrito = Carrito.obtener().find(
                item => item.producto === producto._id
            );
            
            const cantidadActual = productoEnCarrito
            ? productoEnCarrito.cantidad
            : 0;
            
            if (cantidadActual >= producto.stock) {
                alert('Has alcanzado el límite de unidades disponibles.');
                return;
            }
            
            Carrito.agregar(producto, 1);
            actualizarContador();
            botonCarrito.textContent = '✓ Agregado al carrito';
            botonCarrito.disabled = true;
            setTimeout(() => {
                botonCarrito.textContent = 'Agregar al carrito';
                botonCarrito.disabled = false;
            }, 1200);
});    

        listaProductos.appendChild(tarjeta);
    });
}

buscador.addEventListener('input', cargarProductos);

// Filtrar por categoría
filtros.forEach(boton => {

    boton.addEventListener('click', () => {

        filtros.forEach(filtro => {
            filtro.classList.remove('activo');
        });

        boton.classList.add('activo');

        categoriaSeleccionada = boton.dataset.categoria;

        cargarProductos();
    });
});

// Cargar productos al iniciar
cargarProductos();

// Actualizar el contador del carrito
function actualizarContador() {

    const contador = document.getElementById('contadorCarrito');

    if (contador) {
        contador.textContent = Carrito.cantidad();
    }

    const enlaceCarrito = document.querySelector('.nav-carrito');

    if (enlaceCarrito) {
        enlaceCarrito.textContent =
            `🛍️ Carrito (${Carrito.cantidad()})`;
    }

}