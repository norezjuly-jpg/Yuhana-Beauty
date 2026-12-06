const API_URL = 'http://localhost:3000';

// Verificar la sesión del administrador
const usuarioAdmin = Sesion.user();

if (!Sesion.token() || usuarioAdmin?.rol !== 'admin') {
    window.location.replace('login.html');
    throw new Error('Acceso administrativo requerido');
}

// aqui Cierra sesión
document.getElementById('cerrarSesion')
    .addEventListener('click', () => {
        Sesion.cerrar();
        window.location.replace('login.html');
    });

// Elementos del menú administrativo
const botonesMenu = document.querySelectorAll(
    '.menu-item[data-seccion]'
);

const secciones = document.querySelectorAll(
    '.seccion-admin'
);

// aqui esta la navegación entre secciones
botonesMenu.forEach(boton => {

    boton.addEventListener('click', () => {

        const seccionSeleccionada = boton.dataset.seccion;

        // Ocultar todas las secciones
        secciones.forEach(seccion => {
            seccion.hidden = true;
        });

        // Mostrar la sección seleccionada
        document.getElementById(
            seccionSeleccionada
        ).hidden = false;

        // Quitar el estilo activo de los botones
        botonesMenu.forEach(item => {
            item.classList.remove('activo');
        });

        // Resaltar el botón seleccionado
        boton.classList.add('activo');

    });

});

// Elementos de la tabla
const tablaProductos = document.getElementById('tablaProductos');

// Obtener productos desde la API
async function cargarProductos() {

    try {

        const respuesta = await fetch(`${API_URL}/productos`);

        if (!respuesta.ok) {
            throw new Error('No se pudieron cargar los productos');
        }

        const productos = await respuesta.json();

        mostrarProductos(productos);
        actualizarEstadisticas(productos);

    } catch (error) {

        console.error(error);

        tablaProductos.innerHTML = `
            <tr>
                <td colspan="6">
                    Error al conectar con el servidor.
                </td>
            </tr>
        `;
    }
}

// Mostrar productos en la tabla
function mostrarProductos(productos) {

    tablaProductos.innerHTML = '';

    if (productos.length === 0) {

        tablaProductos.innerHTML = `
            <tr>
                <td colspan="6">
                    No hay productos registrados.
                </td>
            </tr>
        `;

        return;
    }

    productos.forEach(producto => {

        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td><img alt="Imagen del producto"></td>
            <td class="nombre-producto"></td>
            <td class="categoria-producto"></td>
            <td class="precio-producto"></td>
            <td class="stock-producto"></td>
            <td>
                <button class="btn-editar">
                    Editar
                </button>
                <button class="btn-eliminar">
                    Eliminar
                </button>
            </td>
        `;

        const imagen = fila.querySelector('img');

        imagen.src = /^https?:\/\//i.test(producto.imagen)
            ? producto.imagen
            : `../${producto.imagen}`;

        imagen.alt = producto.nombre;

        fila.querySelector('.nombre-producto').textContent =
            producto.nombre;

        fila.querySelector('.categoria-producto').textContent =
            producto.categoria;

        fila.querySelector('.precio-producto').textContent =
            `RD$ ${Number(producto.precio).toFixed(2)}`;

        fila.querySelector('.stock-producto').textContent =
            producto.stock;

        fila.querySelector('.btn-editar').dataset.id =
            producto._id;

        fila.querySelector('.btn-eliminar').dataset.id =
            producto._id;

        tablaProductos.appendChild(fila);

    });
}

// Calcular estadísticas del inventario
function actualizarEstadisticas(productos) {

    const categorias = new Set(
        productos.map(producto => producto.categoria)
    );

    const stockTotal = productos.reduce(
        (total, producto) => total + Number(producto.stock),
        0
    );

    document.getElementById('totalProductos').textContent =
        productos.length;

    document.getElementById('totalCategorias').textContent =
        categorias.size;

    document.getElementById('totalStock').textContent =
        stockTotal;
}

// Cargar los productos al iniciar
cargarProductos();

// Elementos del formulario
const modalProducto = document.getElementById('modalProducto');
const formProducto = document.getElementById('formProducto');
const tituloModal = document.getElementById('tituloModal');

const nuevoProducto = document.getElementById('nuevoProducto');
const cerrarModal = document.getElementById('cerrarModal');
const cancelarProducto = document.getElementById('cancelarProducto');

const campoImagen = document.getElementById('imagen');
const imagenPrevia = document.getElementById('imagenPrevia');
const textoVistaPrevia = document.getElementById('textoVistaPrevia');
const mensajeFormulario = document.getElementById('mensajeFormulario');

let elementoAnterior = null;

// Abrir formulario para registrar un producto
nuevoProducto.addEventListener('click', () => {

    formProducto.reset();

    document.getElementById('productoId').value = '';

    tituloModal.textContent = 'Nuevo producto';

    mensajeFormulario.textContent = '';
    mensajeFormulario.className = '';

    actualizarVistaPrevia();

    elementoAnterior = document.activeElement;

    modalProducto.hidden = false;

    document.body.style.overflow = 'hidden';

    document.getElementById('nombre').focus();

});

// Cerrar formulario
function cerrarFormulario() {

    modalProducto.hidden = true;

    document.body.style.overflow = '';

    formProducto.reset();

    actualizarVistaPrevia();

    elementoAnterior?.focus();
}

// Botones para cerrar
cerrarModal.addEventListener('click', cerrarFormulario);

cancelarProducto.addEventListener('click', cerrarFormulario);

// Cerrar al presionar fuera del formulario
modalProducto.addEventListener('click', (evento) => {

    if (evento.target === modalProducto) {
        cerrarFormulario();
    }

});

// Cerrar con la tecla Escape
document.addEventListener('keydown', (evento) => {

    if (evento.key === 'Escape' && !modalProducto.hidden) {
        cerrarFormulario();
    }

});

// Mostrar vista previa de la fotografía
function actualizarVistaPrevia() {

    const ruta = campoImagen.value.trim();

    if (!ruta) {

        imagenPrevia.hidden = true;
        imagenPrevia.removeAttribute('src');

        textoVistaPrevia.hidden = false;
        textoVistaPrevia.textContent = 'Vista previa de la imagen';

        return;
    }

    imagenPrevia.src = /^https?:\/\//i.test(ruta)
        ? ruta
        : `../${ruta}`;

    imagenPrevia.hidden = false;
    textoVistaPrevia.hidden = true;
}

// Detectar cambios en el campo de imagen
campoImagen.addEventListener('input', actualizarVistaPrevia);

// se mostrara un mensaje si la imagen no existe
imagenPrevia.addEventListener('error', () => {

    imagenPrevia.hidden = true;

    textoVistaPrevia.hidden = false;
    textoVistaPrevia.textContent = 'No se pudo cargar la imagen';

});

// Registrar un nuevo producto
formProducto.addEventListener('submit', async (evento) => {

    evento.preventDefault();

    const id = document.getElementById('productoId').value;

    const esEdicion = id !== '';
    const url = esEdicion
    ? `${API_URL}/productos/${encodeURIComponent(id)}`
    : `${API_URL}/productos`;

    const metodo = esEdicion ? 'PUT' : 'POST';

    const producto = {
        nombre: document.getElementById('nombre').value.trim(),
        descripcion: document.getElementById('descripcion').value.trim(),
        precio: Number(document.getElementById('precio').value),
        stock: Number(document.getElementById('stock').value),
        categoria: document.getElementById('categoria').value,
        imagen: campoImagen.value.trim()
    };

    const botonGuardar = formProducto.querySelector(
        'button[type="submit"]'
    );

    mensajeFormulario.textContent = '';
    mensajeFormulario.className = '';

    botonGuardar.disabled = true;
    botonGuardar.textContent = 'Guardando...';

    try {

        const respuesta = await fetch(url, {
         method: metodo,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${Sesion.token()}`
            },
            body: JSON.stringify(producto)
        });

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(
                datos.mensaje || datos.msg || 'No se pudo guardar el producto'
            );
        }

        cerrarFormulario();

        await cargarProductos();

        mostrarNotificacion(
            esEdicion
            ? 'Producto actualizado correctamente.'
            : 'Producto registrado correctamente.'
        );

    } catch (error) {

        mensajeFormulario.textContent = error.message;
        mensajeFormulario.className = 'error';

    } finally {

        botonGuardar.disabled = false;
        botonGuardar.textContent = 'Guardar producto';

    }

});

// Abrir formulario para editar un producto
tablaProductos.addEventListener('click', async (evento) => {

    const boton = evento.target.closest('.btn-editar');

    if (!boton) return;

    const id = boton.dataset.id;

    try {

        const respuesta = await fetch(
            `${API_URL}/productos/${encodeURIComponent(id)}`
        );

        if (!respuesta.ok) {
            throw new Error('No se pudo obtener el producto');
        }

        const producto = await respuesta.json();

        formProducto.reset();

        tituloModal.textContent = 'Editar producto';

        document.getElementById('productoId').value = producto._id;
        document.getElementById('nombre').value = producto.nombre;
        document.getElementById('descripcion').value = producto.descripcion;
        document.getElementById('precio').value = producto.precio;
        document.getElementById('stock').value = producto.stock;
        document.getElementById('categoria').value = producto.categoria;

        campoImagen.value = producto.imagen;

        mensajeFormulario.textContent = '';
        mensajeFormulario.className = '';

        actualizarVistaPrevia();

        elementoAnterior = document.activeElement;

        modalProducto.hidden = false;

        document.body.style.overflow = 'hidden';

        document.getElementById('nombre').focus();

    } catch (error) {

        alert(error.message);

    }

});

// Eliminar un producto
tablaProductos.addEventListener('click', async (evento) => {

    const boton = evento.target.closest('.btn-eliminar');

    if (!boton) return;

    const id = boton.dataset.id;

    const nombre = boton.closest('tr')
        .querySelector('.nombre-producto').textContent;

    const confirmar = confirm(
        `¿Estás segura de que deseas eliminar "${nombre}"?`
    );

    if (!confirmar) return;

    boton.disabled = true;

    try {

        const respuesta = await fetch(
            `${API_URL}/productos/${encodeURIComponent(id)}`,
            {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${Sesion.token()}`
                }
            }
        );

        const datos = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(
                datos.mensaje || datos.msg || 'No se pudo eliminar el producto'
            );
        }

        await cargarProductos();

       mostrarNotificacion('Producto eliminado correctamente.');

    } catch (error) {

        mostrarNotificacion(error.message, 'error');

    } finally {

        boton.disabled = false;

    }

});

// Notificaciones personalizadas
function mostrarNotificacion(mensaje, tipo = 'exito') {

    const contenedor = document.getElementById(
        'contenedorNotificaciones'
    );

    const notificacion = document.createElement('div');

    notificacion.className = `notificacion ${tipo}`;

    notificacion.innerHTML = `
        <span class="notificacion-icono"></span>

        <div class="notificacion-contenido">
            <h4></h4>
            <p></p>
        </div>

        <button class="notificacion-cerrar"
                aria-label="Cerrar notificación">
            &times;
        </button>
    `;

    notificacion.querySelector('.notificacion-icono').textContent =
        tipo === 'exito' ? '✅' : '⚠️';

    notificacion.querySelector('h4').textContent =
        tipo === 'exito'
            ? 'Operación exitosa'
            : 'Ha ocurrido un error';

    notificacion.querySelector('p').textContent = mensaje;

    notificacion.querySelector('.notificacion-cerrar')
        .addEventListener('click', () => {
            notificacion.remove();
        });

    contenedor.appendChild(notificacion);

    // Desaparece automáticamente después de 5 segundos
    setTimeout(() => {
        notificacion.remove();
    }, 5000);
}

// Obtener los pedidos desde la API
async function cargarPedidos() {

    const tablaPedidos = document.getElementById('tablaPedidos');

    try {

        const pedidos = await peticion('/pedidos');

        document.getElementById('totalPedidos').textContent =
            pedidos.length;

        mostrarPedidos(pedidos);

    } catch (error) {

        tablaPedidos.innerHTML = `
            <tr>
                <td colspan="6">
                    No se pudieron cargar los pedidos.
                </td>
            </tr>
        `;

        mostrarNotificacion(error.message, 'error');

    }
}

// Mostrar los pedidos en la tabla administrativa
function mostrarPedidos(pedidos) {

    const tablaPedidos = document.getElementById('tablaPedidos');

    tablaPedidos.innerHTML = '';

    if (pedidos.length === 0) {

        tablaPedidos.innerHTML = `
            <tr>
                <td colspan="6">
                    No hay pedidos registrados.
                </td>
            </tr>
        `;

        return;
    }

    pedidos.forEach(pedido => {

        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td class="codigo-pedido"></td>
            <td class="cliente-pedido"></td>
            <td class="fecha-pedido"></td>
            <td class="total-pedido"></td>
            <td>
                <select class="estado-pedido">
                    <option value="pendiente">Pendiente</option>
                    <option value="enviado">Enviado</option>
                    <option value="entregado">Entregado</option>
                </select>
            </td>
            <td>
                <button class="btn-actualizar-pedido">
                    Actualizar
                </button>
            </td>
        `;

        fila.querySelector('.codigo-pedido').textContent =
            '#' + pedido._id.slice(-8).toUpperCase();

        fila.querySelector('.cliente-pedido').textContent =
            pedido.usuario?.nombre || 'Cliente no disponible';

        fila.querySelector('.fecha-pedido').textContent =
            new Date(pedido.createdAt).toLocaleDateString('es-DO');

        fila.querySelector('.total-pedido').textContent =
            `RD$ ${Number(pedido.total).toFixed(2)}`;

        fila.querySelector('.estado-pedido').value =
            pedido.estado;

        fila.querySelector('.btn-actualizar-pedido').dataset.id =
            pedido._id;

        tablaPedidos.appendChild(fila);

    });
}

// Actualizar el estado de un pedido
document.getElementById('tablaPedidos')
    .addEventListener('click', async (evento) => {

        const boton = evento.target.closest(
            '.btn-actualizar-pedido'
        );

        if (!boton) return;

        const id = boton.dataset.id;

        const estado = boton.closest('tr')
            .querySelector('.estado-pedido').value;

        boton.disabled = true;
        boton.textContent = 'Actualizando...';

        try {

            await peticion(
                `/pedidos/${encodeURIComponent(id)}/estado`,
                {
                    metodo: 'PUT',
                    body: { estado }
                }
            );

            mostrarNotificacion(
                'Estado del pedido actualizado correctamente.'
            );

            await cargarPedidos();

        } catch (error) {

            mostrarNotificacion(error.message, 'error');

        } finally {

            boton.disabled = false;
            boton.textContent = 'Actualizar';

        }
    });

    // Cargar los pedidos al iniciar el panel
    cargarPedidos();