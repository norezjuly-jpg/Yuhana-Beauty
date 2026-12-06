const API = 'http://localhost:3000';

const esc = (t) => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const Sesion = {
  guardar(token, user) { localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(user)); },
  token() { return localStorage.getItem('token'); },
  user() { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } },
  cerrar() { localStorage.removeItem('token'); localStorage.removeItem('user'); },
};

async function peticion(ruta, { metodo = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (Sesion.token()) headers.Authorization = 'Bearer ' + Sesion.token();
  const res = await fetch(API + ruta, { method: metodo, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.msg || 'Error en la petición');
  return data;
}

const Carrito = {
  obtener() { try { return JSON.parse(localStorage.getItem('carrito')) || []; } catch { return []; } },
  guardar(c) { localStorage.setItem('carrito', JSON.stringify(c)); },
  agregar(p, cant = 1) {
    const c = this.obtener();
    const item = c.find(x => x.producto === p._id);
    if (item) item.cantidad += cant;
    else c.push({ producto: p._id, nombre: p.nombre, precio: p.precio, cantidad: cant });
    this.guardar(c);
  },
  cambiar(id, delta) {
    const c = this.obtener();
    const item = c.find(x => x.producto === id);
    if (item) item.cantidad += delta;
    this.guardar(c.filter(x => x.cantidad > 0));
  },
  quitar(id) { this.guardar(this.obtener().filter(x => x.producto !== id)); },
  vaciar() { localStorage.removeItem('carrito'); },
  total() { return this.obtener().reduce((s, i) => s + i.precio * i.cantidad, 0); },
  cantidad() { return this.obtener().reduce((s, i) => s + i.cantidad, 0); },
};