const Producto = require('../models/Producto');

// Obtener todos los productos
const obtenerProductos = async (req, res) => {
    try {
        const { busqueda, categoria } = req.query;

        const filtros = {};

        if (typeof busqueda === 'string' && busqueda.trim()) {
            const texto = busqueda.trim()
                .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

            filtros.nombre = {
                $regex: texto,
                $options: 'i'
            };
        }

        if (typeof categoria === 'string' && categoria.trim()) {
            filtros.categoria = categoria.trim();
        }

        const productos = await Producto.find(filtros);

        res.status(200).json(productos);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        });
    }
};

const obtenerProductoPorId = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json(producto);
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al buscar el producto'
        });
    }
};

const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio, categoria, stock, imagen } = req.body;

        const producto = new Producto({
            nombre,
            descripcion,
            precio,
            categoria,
            stock,
            imagen
        });

        await producto.save();

        res.status(201).json({
            mensaje: 'Producto creado correctamente',
            producto
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al crear el producto',
            error: error.message
        });
    }
};

// Actualizamos un producto
const actualizarProducto = async (req, res) => {
    try {
        const campos = [
            'nombre', 'descripcion', 'precio',
            'categoria', 'stock', 'imagen'
        ];

        const datos = {};

        for (const campo of campos) {
            if (req.body[campo] !== undefined) {
                datos[campo] = req.body[campo];
            }
        }

        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            datos,
            {
                new: true,
                runValidators: true
            }
        );

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto actualizado correctamente',
            producto
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el producto',
            error: error.message
        });
    }
};

// Eliminamos un producto
const eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(
            req.params.id
        );

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al eliminar el producto'
        });
    }
};

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};