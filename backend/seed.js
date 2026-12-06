require('dotenv').config();

const mongoose = require('mongoose');
const Producto = require('./models/Producto');
const User = require('./models/User');
const Order = require('./models/Order');

// Catálogo inicial de Yuhana Beauty
const productos = [
    {
        nombre: 'Labial Velvet Rose',
        descripcion: 'Labial mate con acabado suave y elegante.',
        precio: 450,
        categoria: 'Labiales',
        stock: 20,
        imagen: 'img/labial-velvet-rose.jpg'
    },
    {
        nombre: 'Base Natural Glow',
        descripcion: 'Base de maquillaje de cobertura media y acabado natural.',
        precio: 850,
        categoria: 'Rostro',
        stock: 15,
        imagen: 'img/base-natural-glow.jpg'
    },
    {
        nombre: 'Labial Pink Blossom',
        descripcion: 'Labial cremoso en tono rosa con acabado satinado.',
        precio: 550,
        categoria: 'Labiales',
        stock: 25,
        imagen: 'img/labial-pink-blossom.jpg'
    },
    {
        nombre: 'Gloss Crystal Shine',
        descripcion: 'Brillo labial con acabado luminoso y destellos delicados.',
        precio: 380,
        categoria: 'Labiales',
        stock: 30,
        imagen: 'img/gloss-crystal-shine.jpg'
    },
    {
        nombre: 'Rubor Sweet Peach',
        descripcion: 'Rubor en tono durazno con acabado suave y natural.',
        precio: 650,
        categoria: 'Rostro',
        stock: 18,
        imagen: 'img/rubor-sweet-peach.jpg'
    },
    {
        nombre: 'Iluminador Golden Glow',
        descripcion: 'Iluminador con reflejos dorados y textura sedosa.',
        precio: 750,
        categoria: 'Rostro',
        stock: 20,
        imagen: 'img/iluminador-golden-glow.jpg'
    },
    {
        nombre: 'Polvo Soft Touch',
        descripcion: 'Polvo suelto de textura ligera y acabado mate.',
        precio: 600,
        categoria: 'Rostro',
        stock: 22,
        imagen: 'img/polvo-soft-touch.jpg'
    },
    {
        nombre: 'Paleta Lavender Dreams',
        descripcion: 'Paleta de seis sombras en tonos rosas y lilas.',
        precio: 1200,
        categoria: 'Ojos',
        stock: 12,
        imagen: 'img/paleta-lavender-dreams.jpg'
    },
    {
        nombre: 'Máscara Infinity Lash',
        descripcion: 'Máscara de pestañas negra con efecto de volumen y definición.',
        precio: 580,
        categoria: 'Ojos',
        stock: 25,
        imagen: 'img/mascara-infinity-lash.jpg'
    },
    {
        nombre: 'Delineador Midnight Black',
        descripcion: 'Delineador líquido negro con aplicador de punta fina.',
        precio: 350,
        categoria: 'Ojos',
        stock: 30,
        imagen: 'img/delineador-midnight-black.jpg'
    }
];

// Usuarios de prueba (la contraseña se encripta con bcrypt al guardar)
const usuarios = [
    {
        nombre: 'Administrador Yuhana',
        email: 'admin@yuhana.com',
        password: 'Admin123*',
        rol: 'admin'
    },
    {
        nombre: 'Cliente Demo',
        email: 'cliente@yuhana.com',
        password: 'Cliente123*',
        rol: 'cliente'
    }
];

// Inicializar la base de datos
async function ejecutarSeed() {

    try {

        await mongoose.connect(process.env.MONGODB_URI);

        console.log('Conexión exitosa a MongoDB');

        // Verificar que estamos en la base de datos de desarrollo
        if (mongoose.connection.name !== 'yuhana_beauty') {
            throw new Error('Base de datos incorrecta');
        }

        // Validar los productos antes de eliminar registros
        for (const producto of productos) {
            await new Producto(producto).validate();
        }

        // Limpiar la colección de pedidos
        await Order.deleteMany({});

        // Limpiar la colección de productos
        await Producto.deleteMany({});

        console.log('Colección de productos limpiada');

        // Insertar los productos iniciales
        await Producto.insertMany(productos);

        console.log('10 productos registrados correctamente');

        console.log('Seed de productos completado');

        // Limpiar y crear los usuarios de prueba
        await User.deleteMany({});

        // create() (no insertMany) para que se ejecute el hash de bcrypt
        for (const datos of usuarios) {
            await User.create(datos);
        }

        console.log('Usuarios de prueba creados (admin y cliente)');

    } catch (error) {

        console.error('Error al ejecutar el seed:', error.message);

        process.exitCode = 1;

    } finally {

        await mongoose.disconnect();

        console.log('Conexión con MongoDB cerrada');

    }
}

ejecutarSeed();