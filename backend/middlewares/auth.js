const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.proteger = async (req, res, next) => {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.split(' ')[1] : null;
  if (!token) return res.status(401).json({ msg: 'No autenticado' });
  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(id);
    if (!req.user) return res.status(401).json({ msg: 'Usuario no existe' });
    next();
  } catch {
    res.status(401).json({ msg: 'Token inválido o expirado' });
  }
};

exports.soloAdmin = (req, res, next) =>
  req.user?.rol === 'admin' ? next() : res.status(403).json({ msg: 'Solo administradores' });
