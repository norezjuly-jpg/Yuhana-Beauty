const Producto = require('../models/Producto');
const Order = require('../models/Order');

exports.crearPedido = async (req, res) => {
  const { items } = req.body || {};
  if (!Array.isArray(items) || !items.length) return res.status(400).json({ msg: 'Carrito vacío' });

  const descontados = [];
  try {
    const lineas = [];
    let total = 0;
    for (const it of items) {
      const cant = Number(it.cantidad);
      if (!Number.isInteger(cant) || cant < 1) throw new Error('Cantidad inválida');
      const prod = await Producto.findOneAndUpdate(
        { _id: it.producto, stock: { $gte: cant } },
        { $inc: { stock: -cant } },
        { new: true }
      );
      if (!prod) throw new Error('Stock insuficiente o producto no existe');
      descontados.push({ producto: prod._id, cantidad: cant });
      lineas.push({ producto: prod._id, nombre: prod.nombre, precio: prod.precio, cantidad: cant });
      total += prod.precio * cant;
    }
    const pedido = await Order.create({ usuario: req.user._id, items: lineas, total });
    res.status(201).json(pedido);
  } catch (e) {
    for (const d of descontados)
      await Producto.updateOne({ _id: d.producto }, { $inc: { stock: d.cantidad } });
    res.status(400).json({ msg: e.message });
  }
};

exports.misPedidos = async (req, res) =>
  res.json(await Order.find({ usuario: req.user._id }).sort('-createdAt'));

exports.todosLosPedidos = async (req, res) =>
  res.json(await Order.find().populate('usuario', 'nombre email').sort('-createdAt'));

exports.cambiarEstado = async (req, res) => {
    try {
        const { estado } = req.body || {};

        const estadosPermitidos = [
            'pendiente',
            'enviado',
            'entregado'
        ];

        if (!estadosPermitidos.includes(estado)) {
            return res.status(400).json({
                msg: 'Estado de pedido no válido'
            });
        }

        const pedido = await Order.findByIdAndUpdate(
            req.params.id,
            { estado },
            { new: true, runValidators: true }
        );

        if (!pedido) {
            return res.status(404).json({
                msg: 'Pedido no encontrado'
            });
        }

        res.json(pedido);

    } catch (error) {
        if (error.name === 'CastError' ||
            error.name === 'ValidationError') {
            return res.status(400).json({
                msg: 'Datos del pedido no válidos'
            });
        }

        res.status(500).json({
            msg: 'Error al actualizar el pedido'
        });
    }
};