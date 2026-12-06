# Yuhana Beauty

**Realza tu esencia.**

Tienda virtual de maquillaje y cosméticos que permite
explorar productos, realizar pedidos y gestionar el
inventario mediante un panel administrativo.

## Proyecto académico

Proyecto final de Programación Web Full Stack.

Docente: Luis Soto.

## Integrantes

- Yuliana Mateo - 2025-0909
- Yohana Montero - 2025-0939

## Tecnologías utilizadas

- HTML5, CSS3 y JavaScript
- Node.js y Express
- MongoDB y Mongoose
- Arquitectura MVC
- Autenticación JWT
- bcryptjs
- LocalStorage
- Git y GitHub

## Funcionalidades del cliente

- Registro e inicio de sesión.
- Catálogo de productos.
- Búsqueda de productos por nombre.
- Filtros por categoría.
- Visualización de detalles de productos.
- Carrito de compras con LocalStorage.
- Modificación de cantidades y eliminación de productos.
- Confirmación de pedidos.
- Validación de stock disponible.
- Historial personal de pedidos.
- Consulta del estado de los pedidos.
- Cierre de sesión.

## Funcionalidades del administrador

- Panel administrativo.
- Resumen de productos, categorías, stock y pedidos.
- Creación de productos.
- Consulta de productos.
- Edición de productos.
- Eliminación de productos.
- Gestión de imágenes de productos.
- Consulta de los pedidos de los clientes.
- Actualización del estado de los pedidos.
- Acceso protegido mediante JWT y roles.

## Requisitos previos

- Node.js 22.12 o superior.
- MongoDB instalado y en ejecución o MongoDB Atlas.
- Git.
- Visual Studio Code (recomendado).
- Extensión Live Server (recomendada).

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/norezjuly-jpg/Yuhana-Beauty.git
cd Yuhana-Beauty
```

### 2. Instalar las dependencias

```bash
cd backend
npm install
```

### 3. Configurar las variables de entorno

Crear un archivo `.env` dentro de la carpeta `backend`,
utilizando `.env.example` como referencia.

```dotenv
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/yuhana_beauty
JWT_SECRET=una_clave_larga_y_aleatoria
JWT_EXPIRES=7d
```

Generar una clave JWT privada mediante:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Utilizar el resultado como valor de JWT_SECRET.

El archivo `.env` no debe subirse a GitHub.

### 4. Cargar los datos iniciales

```bash
npm run seed
```

El seed registra:

- 10 productos de maquillaje.
- 3 categorías: Labiales, Rostro y Ojos.
- Un usuario administrador.
- Un usuario cliente.

**Advertencia:** ejecutar el seed elimina los productos,
usuarios y pedidos anteriores de la base de datos
yuhana_beauty. Utilizar únicamente en desarrollo.

### 5. Iniciar el servidor

```bash
npm start
```

Para trabajar en modo desarrollo con Nodemon:

```bash
npm run dev
```

El servidor estará disponible en:

http://localhost:3000

### 6. Ejecutar el frontend

Abrir el archivo `frontend/index.html` utilizando
la extensión Live Server de Visual Studio Code.

Mantener el backend en ejecución mientras se utiliza
la tienda virtual.

## Usuarios de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@yuhana.com | Admin123* |
| Cliente | cliente@yuhana.com | Cliente123* |

Estas credenciales son exclusivamente para desarrollo
y demostración del proyecto académico.

## Rutas de la API REST

### Autenticación

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/auth/registro` | Público |
| POST | `/auth/login` | Público |

### Productos

| Método | Ruta | Acceso |
|---|---|---|
| GET | `/productos` | Público |
| GET | `/productos/:id` | Público |
| POST | `/productos` | Administrador |
| PUT | `/productos/:id` | Administrador |
| DELETE | `/productos/:id` | Administrador |

### Pedidos

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/pedidos` | Autenticado |
| GET | `/pedidos/mis-pedidos` | Autenticado |
| GET | `/pedidos` | Administrador |
| PUT | `/pedidos/:id/estado` | Administrador |

Las rutas protegidas requieren el encabezado:

Authorization: Bearer <token>

## Estados de los pedidos

- Pendiente.
- Enviado.
- Entregado.

## Seguridad y validaciones

- Contraseñas protegidas mediante hash con bcryptjs.
- Autenticación mediante JSON Web Token (JWT).
- Control de acceso según el rol del usuario.
- Registro público limitado al rol cliente.
- Validación de los datos de los productos.
- Validación de cantidades solicitadas.
- Control de stock disponible.
- Cálculo del total del pedido desde el backend.
- Descuento atómico de stock por producto.
- Restauración del stock descontado ante errores
  controlados durante la creación del pedido.
- Historial de pedidos privado para cada usuario.
- Protección de las rutas administrativas.
- Variables de entorno excluidas del repositorio.

## Pruebas realizadas

- Registro e inicio de sesión.
- Búsqueda y filtros de productos.
- Funcionamiento del carrito.
- Creación de pedidos.
- Descuento automático del stock.
- Rechazo de pedidos con stock insuficiente.
- Rechazo de pedidos vacíos.
- Actualización del estado de los pedidos.
- Privacidad del historial de compras.
- Creación, edición y eliminación de productos.
- Respuesta 401 para solicitudes no autenticadas.
- Respuesta 403 para usuarios sin permisos administrativos.

## Propósito del proyecto

Yuhana Beauty fue desarrollado con fines académicos
para aplicar los conocimientos adquiridos durante
la asignatura de Programación Web Full Stack,
integrando frontend, backend, bases de datos,
seguridad y gestión de una tienda virtual.

---

**Yuhana Beauty | Realza tu esencia.**