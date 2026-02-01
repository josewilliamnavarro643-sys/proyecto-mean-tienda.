const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/tienda');

const Producto = mongoose.model('Producto', {
    nombre: String,
    precio: Number
});

app.get('/productos', async (req, res) => {
    const productos = await Producto.find();
    res.json(productos);
});

app.post('/productos', async (req, res) => {
    const nuevo = new Producto(req.body);
    await nuevo.save();
    res.json(nuevo);
});

app.delete('/productos/:id', async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Eliminado' });
});

app.listen(3000, () => console.log('Server on port 3000'));