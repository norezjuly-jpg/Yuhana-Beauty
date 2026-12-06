const jwt = require('jsonwebtoken');
const User = require('../models/User');

const firmar = (u) => jwt.sign({ id: u._id, rol: u.rol }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
const datos = (u) => ({ id: u._id, nombre: u.nombre, email: u.email, rol: u.rol });

exports.registro = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password) return res.status(400).json({ msg: 'Completa todos los campos' });
    if (await User.findOne({ email })) return res.status(400).json({ msg: 'El correo ya está registrado' });
    const user = await User.create({ nombre, email, password });
    res.status(201).json({ token: firmar(user), user: datos(user) });
  } catch (e) { res.status(500).json({ msg: e.message }); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.compararPassword(password)))
      return res.status(401).json({ msg: 'Credenciales inválidas' });
    res.json({ token: firmar(user), user: datos(user) });
  } catch (e) { res.status(500).json({ msg: e.message }); }
};

exports.perfil = (req, res) => res.json(datos(req.user));
