// src/index.ts
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { setupSwagger } from './config/swagger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ejemplo de comentario JSDoc para Swagger
/**
 * @swagger
 * /:
 *   get:
 *     summary: Ruta base de la API
 *     responses:
 *       200:
 *         description: OK
 */
app.get('/', (req, res) => {
  res.send('API funcionando correctamente');
});

// Inicializar Swagger
setupSwagger(app);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});