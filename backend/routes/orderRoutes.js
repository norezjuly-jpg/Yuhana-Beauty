const router = require('express').Router();
const { crearPedido, misPedidos, todosLosPedidos, cambiarEstado } = require('../controllers/orderController');
const { proteger, soloAdmin } = require('../middlewares/auth');

router.post('/', proteger, crearPedido);
router.get('/mis-pedidos', proteger, misPedidos);
router.get('/', proteger, soloAdmin, todosLosPedidos);
router.patch('/:id/estado', proteger, soloAdmin, cambiarEstado);

module.exports = router;
