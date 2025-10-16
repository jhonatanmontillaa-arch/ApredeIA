// app.js
const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Conexión a MongoDB
connectDB();

// Rutas de prueba (por ahora)
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});

// Puerto
const PORT = process.env.PORT || 3000;
//Usuarios
const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);
//Categorías
const categoryRoutes = require('./routes/categoryRoutes');
app.use('/categories', categoryRoutes);
//Cuestionarios
const questionRoutes = require('./routes/questionRoutes');
app.use('/questions', questionRoutes);

app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
