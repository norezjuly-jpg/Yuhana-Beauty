require('dotenv').config();

const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/db');
const productoRoutes = require('./routes/productoRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/productos', productoRoutes);

// aqui esta la Ruta principal de prueba
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Bienvenidos a Yuhana Beauty',
        estado: 'Servidor funcionando correctamente'
    });
});

// El puerto del servidor
const PORT = process.env.PORT || 3000;

// Conectar la base de datos e iniciar el servidor
const iniciarServidor = async () => {
    await conectarDB();

    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
};

iniciarServidor();