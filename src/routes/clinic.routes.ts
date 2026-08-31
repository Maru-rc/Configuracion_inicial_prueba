import { Router } from 'express';
import { createClinic, deleteClinic, getAllClinics, getClinicById, updateClinic } from '../controllers/clinic.controller';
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
 *         - estaUsando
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
 *         estaUsando:
 *           type: boolean
 *           example: true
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
 *         description: Clínica creada correctamente
 *       400:
 *         description: Datos inválidos o NIT duplicado
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *       500:
 *         description: Error interno del servidor
 *   get:
 *     summary: Lista las clínicas activas
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de clínicas activas
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *
 * /api/clinicas/{id}:
 *   get:
 *     summary: Obtiene una clínica por ID
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Clínica encontrada
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *       404:
 *         description: Clínica no encontrada
 *   put:
 *     summary: Actualiza una clínica
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ClinicInput'
 *     responses:
 *       200:
 *         description: Clínica actualizada
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *       404:
 *         description: Clínica no encontrada
 *   delete:
 *     summary: Desactiva una clínica sin borrarla físicamente
 *     tags: [Clinicas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Clínica desactivada correctamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *       404:
 *         description: Clínica no encontrada
 */
router.get('/', authMiddleware, adminMiddleware, getAllClinics);
router.get('/:id', authMiddleware, adminMiddleware, getClinicById);
router.post('/', authMiddleware, adminMiddleware, createClinic);
router.put('/:id', authMiddleware, adminMiddleware, updateClinic);
router.delete('/:id', authMiddleware, adminMiddleware, deleteClinic);

export default router;
