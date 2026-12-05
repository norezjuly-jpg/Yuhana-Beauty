# Yuhana Beauty

Realza tu esencia.

Tienda virtual de maquillaje y cosméticos con panel
de administración.

## Proyecto académico

Proyecto final de Programación Web Full Stack.

Docente: Luis Soto.

## Integrantes

- Yuliana Mateo 2025-0909
- Yohana Montero 2025-0939

## Tecnologías

- HTML, CSS y JavaScript
- Node.js y Express
- MongoDB y Mongoose
- Arquitectura MVC
- Autenticación JWT
- Git y GitHub

## Funcionalidades

- Catálogo de productos con buscador, filtros y detalle de producto.
- Registro e inicio de sesión de usuarios.
- Autenticación con JWT y contraseñas encriptadas con bcryptjs.
- Roles de **administrador** y **cliente**.
- Carrito de compras.
- Registro de pedidos con control de stock.
- Historial de compras del cliente.
- Panel administrativo con CRUD de productos.

## Requisitos previos

- Node.js 18 o superior
- MongoDB instalado y en ejecución (o una cuenta de MongoDB Atlas)
- Git

## Instalación

1. Clonar el repositorio y entrar a la carpeta:

```bash
git clone https://github.com/norezjuly-jpg/Yuhana-Beauty.git
cd Yuhana-Beauty
```

2. Instalar las dependencias del backend:

```bash
cd backend
npm install
```

3. Crear el archivo `backend/.env` a partir de `backend/.env.example`:

```dotenv
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/yuhana_beauty
JWT_SECRET=una_clave_larga_y_aleatoria
JWT_EXPIRES=7d
```

> El nombre de la base de datos debe ser `yuhana_beauty`, porque el seed lo verifica antes de borrar datos. El archivo `.env` no se sube a Git.

4. Cargar los datos de prueba (productos y usuarios):

```bash
node seed.js
```

5. Iniciar el servidor:

```bash
node app.js
```

El servidor queda disponible en `http://localhost:3000`.

6. Abrir el frontend: abrir `frontend/index.html` en el navegador (por ejemplo, con la extensión Live Server de VS Code).

## Usuarios de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@yuhana.com | Admin123* |
| Cliente | cliente@yuhana.com | Cliente123* |

Estas credenciales son solo para desarrollo y pruebas.

## Rutas de la API

### Autenticación

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/api/auth/registro` | Público | Crea un cliente y devuelve el token |
| POST | `/api/auth/login` | Público | Inicia sesión y devuelve el token |
| GET | `/api/auth/perfil` | Autenticado | Datos del usuario actual |

### Productos

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `/productos` | Público | Lista de productos (admite búsqueda y categoría) |
| GET | `/productos/:id` | Público | Detalle de un producto |
| POST | `/productos` | Administrador | Crear producto |
| PUT | `/productos/:id` | Administrador | Actualizar producto |
| DELETE | `/productos/:id` | Administrador | Eliminar producto |

### Pedidos

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/api/pedidos` | Autenticado | Crea un pedido y descuenta el stock |
| GET | `/api/pedidos/mis-pedidos` | Autenticado | Historial de compras del usuario |
| GET | `/api/pedidos` | Administrador | Todos los pedidos |
| PATCH | `/api/pedidos/:id/estado` | Administrador | Cambia el estado del pedido |

Las rutas protegidas requieren el encabezado `Authorization: Bearer <token>`.

Estados de pedido: `pendiente`, `pagado`, `enviado`, `entregado`, `cancelado`.

## Seguridad

- Las contraseñas se guardan encriptadas con bcryptjs.
- Los registros públicos siempre crean usuarios con rol `cliente`.
- El precio de cada pedido se toma de la base de datos, no del navegador.
- El stock se descuenta de forma atómica y se revierte si el pedido falla.
- Las rutas de administración exigen token válido y rol `admin`.