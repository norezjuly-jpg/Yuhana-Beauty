const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto' },
    nombre: String,
    precio: Number,
    cantidad: Number,
  }],
  total: Number,
  estado: { type: String, enum: ['pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'], default: 'pendiente' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
