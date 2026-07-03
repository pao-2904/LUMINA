import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import generarGuionesRoutes from './routes/generarGuiones';
import { errorHandler } from './middlewares/errorHandler';

// 1. Cargar variables de entorno del archivo .env
dotenv.config();

const app = express();

// 2. Conectar a la base de datos MongoDB usando Mongoose
const mongoURI = process.env.MONGODB_URI;
if (!mongoURI) {
  console.error('CRÍTICO: La variable de entorno MONGODB_URI no está configurada.');
  process.exit(1);
}

mongoose.connect(mongoURI)
  .then(() => console.log('Conexión establecida con éxito a MongoDB.'))
  .catch((err) => {
    console.error('Fallo al conectar a MongoDB:', err);
    process.exit(1);
  });

// 3. Configurar CORS para permitir comunicación con el frontend
app.use(cors());

// 4. Middleware para procesar cuerpos de solicitud en formato JSON
app.use(express.json());

// 5. Registrar rutas de la aplicación
app.use('/api', generarGuionesRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Hola mundo' });
});

// Ruta para verificar el estado de salud del servidor
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// 6. Registrar middleware centralizado de manejo de errores (siempre al final)
app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor corriendo en el puerto ${port}`));
