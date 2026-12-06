const express = require('express');
const router = express.Router();

const {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController');

const { proteger, soloAdmin } = require('../middlewares/auth');

// Rutas públicas
router.get('/', obtenerProductos);
router.get('/:id', obtenerProductoPorId);

// Rutas administrativas (solo admin con JWT)
router.post('/', proteger, soloAdmin, crearProducto);
router.put('/:id', proteger, soloAdmin, actualizarProducto);
router.delete('/:id', proteger, soloAdmin, eliminarProducto);

module.exports = router;