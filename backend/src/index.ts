import express from 'express';
import cors from 'cors';

const app = express();

// Configurar CORS para permitir peticiones del frontend
app.use(cors());

// Middleware para procesar cuerpos de solicitud JSON
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Hola mundo' });
});

// Ruta para verificar el estado del servidor
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor corriendo en el puerto ${port}`));
