const API_URL = 'http://localhost:3000';

const detalleProducto = document.getElementById('detalleProducto');

// Obtener el ID del producto desde la URL
const parametros = new URLSearchParams(window.location.search);
const id = parametros.get('id');

// Consultar el producto en la API
async function cargarDetalle() {

    if (!id) {
        detalleProducto.textContent = 'Producto no encontrado.';
        return;
    }

    try {
        const respuesta = await fetch(
            `${API_URL}/productos/${encodeURIComponent(id)}`
        );

        if (!respuesta.ok) {
            throw new Error('Producto no encontrado');
        }

        const producto = await respuesta.json();

        mostrarDetalle(producto);

    } catch (error) {
        detalleProducto.textContent =
            'No se pudo cargar la información del producto.';

        console.error(error);
    }
}

// aqui se muestra la información del producto
function mostrarDetalle(producto) {

    detalleProducto.innerHTML = `
        <div class="detalle-imagen">
            <img id="imagenProducto" alt="">
        </div>

        <div class="detalle-info">

            <span id="categoriaProducto"
                  class="producto-categoria"></span>

            <h1 id="nombreProducto"></h1>

            <p id="descripcionProducto"
               class="detalle-descripcion"></p>

            <p id="precioProducto"
               class="detalle-precio"></p>

            <p id="stockProducto"
               class="detalle-stock"></p>

            <div class="selector-cantidad">

                <label for="cantidad">Cantidad:</label>

                <input type="number"
                       id="cantidad"
                       min="1"
                       value="1">

            </div>

            <button id="agregarCarrito"
                    class="btn-carrito" disabled>
                Agregar al carrito
            </button>

        </div>
    `;

    const imagen = document.getElementById('imagenProducto');

    imagen.src = /^https?:\/\//i.test(producto.imagen)
    ? producto.imagen
    : `../${producto.imagen}`;

    imagen.alt = producto.nombre;

    document.getElementById('categoriaProducto')
        .textContent = producto.categoria;

    document.getElementById('nombreProducto')
        .textContent = producto.nombre;

    document.getElementById('descripcionProducto')
        .textContent = producto.descripcion;

    document.getElementById('precioProducto')
        .textContent = `RD$${producto.precio.toFixed(2)}`;

    document.getElementById('stockProducto')
        .textContent = producto.stock > 0
            ? `${producto.stock} unidades disponibles`
            : 'Producto agotado';

    const cantidad = document.getElementById('cantidad');

    cantidad.max = producto.stock;

    if (producto.stock === 0) {
        cantidad.min = 0;
        cantidad.value = 0;
        cantidad.disabled = true;
    }

    // Botón "Agregar al carrito"
    const boton = document.getElementById('agregarCarrito');
    boton.disabled = producto.stock === 0;

    boton.addEventListener('click', () => {
       const cant = Number(cantidad.value);
       
       const productoEnCarrito = Carrito.obtener().find(
        item => item.producto === producto._id
    );
    
    const cantidadActual = productoEnCarrito
    ? productoEnCarrito.cantidad
    : 0;
    
if (!Number.isInteger(cant) || cant < 1) {
    alert('Introduce una cantidad válida.');
    return;
}

if (cantidadActual + cant > producto.stock) {
    alert('No puedes agregar más unidades de las disponibles.');
    return;
}

        Carrito.agregar(producto, cant);
        actualizarContador();

        boton.textContent = '✓ Agregado';
        setTimeout(() => { boton.textContent = 'Agregar al carrito'; }, 1500);
    });
}

function actualizarContador() {
    const contador = document.querySelector('.nav-carrito');

    if (contador) {
        contador.textContent = `🛍️ Carrito (${Carrito.cantidad()})`;
    }
}

// Cargar el producto seleccionado
cargarDetalle();
actualizarContador();