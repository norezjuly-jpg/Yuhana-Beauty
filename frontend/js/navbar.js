(function () {

    const caja = document.getElementById('nav-sesion');

    if (!caja) return;

    const enPages = location.pathname.includes('/pages/');
    const p = enPages ? '' : 'pages/';
    const inicio = enPages ? '../index.html' : 'index.html';

    const u = Sesion.user();

    let opcionesUsuario = '';

    if (u) {

        opcionesUsuario = `
            <span class="nav-usuario">
                Hola, ${esc(u.nombre)}
            </span>

            ${u.rol === 'admin' ? `
                <a href="${p}admin.html">Panel administrativo</a>
            ` : ''}

            <a href="#" id="btn-salir">
                Cerrar sesión
            </a>
        `;

    } else {

        opcionesUsuario = `
            <a href="${p}login.html">Iniciar sesión</a>
            <a href="${p}registro.html">Registrarse</a>
        `;

    }

    caja.innerHTML = `

        <header class="nav-compartida">

            <a href="${inicio}" class="nav-marca">
                <span class="nav-logo">Yuhana Beauty</span>
                <span class="nav-eslogan">Realza tu esencia</span>
            </a>

            <nav class="nav-enlaces" aria-label="Navegación principal">

                <a href="${inicio}">Inicio</a>

                <a href="${inicio}#catalogo">Catálogo</a>

                <a href="${p}pedidos.html">Mis pedidos</a>

            </nav>

            <div class="nav-acciones">

                ${opcionesUsuario}

                <a href="${p}carrito.html" class="nav-carrito">
                    🛍️ Carrito (${Carrito.cantidad()})
                </a>

            </div>

        </header>

    `;

    const salir = document.getElementById('btn-salir');

    if (salir) {

        salir.addEventListener('click', (e) => {

            e.preventDefault();

            Sesion.cerrar();

            location.href = inicio;

        });

    }

})();