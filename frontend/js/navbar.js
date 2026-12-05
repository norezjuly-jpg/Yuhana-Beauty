(function () {
  const caja = document.getElementById('nav-sesion');
  if (!caja) return;
  const p = location.pathname.includes('/pages/') ? '' : 'pages/';
  const u = Sesion.user();
  let html = `<a href="${p}carrito.html">🛒 Carrito (${Carrito.cantidad()})</a> `;
  if (u) {
    if (u.rol === 'admin') html += `<a href="${p}admin.html">Panel</a> `;
    else html += `<a href="${p}pedidos.html">Mis pedidos</a> `;
    html += `<span>Hola, ${esc(u.nombre)}</span> <a href="#" id="btn-salir">Cerrar sesión</a>`;
  } else {
    html += `<a href="${p}login.html">Iniciar sesión</a> <a href="${p}registro.html">Registrarse</a>`;
  }
  caja.innerHTML = html;
  const salir = document.getElementById('btn-salir');
  if (salir) salir.addEventListener('click', (e) => {
    e.preventDefault(); Sesion.cerrar(); location.reload();
  });
})();