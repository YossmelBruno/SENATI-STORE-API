const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/database');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión a MongoDB
connectDB();

// Rutas
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', userRoutes);

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    name: 'SENATI Store API',
    version: '1.0.0',
    status: 'online',
    endpoints: {
      products: '/api/products',
      categories: '/api/categories',
      users: '/api/users',
      health: '/api/health'
    }
  });
});

// Ruta para verificar conexión a MongoDB
app.get('/api/health', (req, res) => {
  const mongoConnected = require('mongoose').connection.readyState === 1;
  res.json({
    server: '✅ Funcionando',
    mongodb: mongoConnected ? '✅ Conectado' : '❌ Desconectado',
    database: mongoConnected ? 'senati_store' : 'N/A',
    timestamp: new Date().toISOString()
  });
});

// Middleware de manejo de errores (global)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Algo salió mal en el servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});
