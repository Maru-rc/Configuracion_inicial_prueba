import { Router } from 'express';
import { createClinic } from '../controllers/clinic.controller';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     ClinicInput:
 *       type: object
 *       required:
 *         - nit
 *         - name
 *         - responsiblePerson
 *         - city
 *         - address
 *       properties:
 *         nit:
 *           type: string
 *           example: "900123456-7"
 *         name:
 *           type: string
 *           example: "Clínica San José"
 *         responsiblePerson:
 *           type: string
 *           example: "Dra. Ana Gómez"
 *         city:
 *           type: string
 *           example: "Bogotá"
 *         address:
 *           type: string
 *           example: "Cra 10 # 15-30"
 *
 * /api/clinicas:
 *   post:
 *     summary: Crea una nueva clínica
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClinicInput'
 *     responses:
 *       201:
 *         description: Clínica creada exitosamente
 *       400:
 *         description: Faltan campos o el NIT ya existe
 *       401:
 *         description: No autenticado o token inválido
 *       403:
 *         description: Solo administradores pueden gestionar clínicas
 *       500:
 *         description: Error interno del servidor
 */
router.post('/', authMiddleware, adminMiddleware, createClinic);

export default router;
