/**
 * Application bootstrap for the medical supply management API.
 *
 * This file initializes the Express instance, loads environment variables,
 * configures middleware, registers all route modules, and connects to PostgreSQL
 * using Sequelize before starting the HTTP server.
 */

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { setupSwagger } from './config/swagger';
import userRoutes from './routes/user.routes';
import clinicRoutes from './routes/clinic.routes';
import almacenRoutes from './routes/almacen.routes';
import medicamentoRoutes from './routes/medicamento.routes';
import inventarioMedicamentoRoutes from './routes/inventario_medicamento.routes';
import solicitudAbastecimientoRoutes from './routes/solicitud_abastecimiento.routes';
import sequelize from './config/database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API funcionando correctamente');
});

app.use('/api/users', userRoutes);
app.use('/api/clinicas', clinicRoutes);
app.use('/api/almacenes', almacenRoutes);
app.use('/api/medicamentos', medicamentoRoutes);
app.use('/api/inventario', inventarioMedicamentoRoutes);
app.use('/api/solicitudes-abastecimiento', solicitudAbastecimientoRoutes);

setupSwagger(app);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida correctamente.');

    await sequelize.sync({ alter: true });
    console.log('Modelos sincronizados con la base de datos.');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error);
    process.exit(1);
  }
};

startServer();