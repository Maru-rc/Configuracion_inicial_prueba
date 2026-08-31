import { Router } from 'express';
import { createMedicamento, deleteMedicamento, getAllMedicamentos, getMedicamentoById, updateMedicamento } from '../controllers/medicamento.controller';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     MedicamentoInput:
 *       type: object
 *       required:
 *         - nombre
 *       properties:
 *         nombre:
 *           type: string
 *           example: "Paracetamol"
 *         descripcion:
 *           type: string
 *           example: "Analgésico y antipirético"
 *         presentacion:
 *           type: string
 *           example: "Tabletas 500mg"
 *         categoria:
 *           type: string
 *           example: "Analgesico"
 *         estaUsando:
 *           type: boolean
 *           example: true
 *
 * /api/medicamentos:
 *   post:
 *     summary: Crea un medicamento
 *     tags: [Medicamentos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MedicamentoInput'
 *     responses:
 *       201:
 *         description: Medicamento creado correctamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *
 *   get:
 *     summary: Lista medicamentos activos
 *     tags: [Medicamentos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de medicamentos activos
 *
 * /api/medicamentos/{id}:
 *   get:
 *     summary: Obtiene un medicamento por ID
 *     tags: [Medicamentos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *   put:
 *     summary: Actualiza un medicamento
 *     tags: [Medicamentos]
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     summary: Desactiva un medicamento
 *     tags: [Medicamentos]
 *     security:
 *       - bearerAuth: []
 */
router.get('/', authMiddleware, adminMiddleware, getAllMedicamentos);
router.get('/:id', authMiddleware, adminMiddleware, getMedicamentoById);
router.post('/', authMiddleware, adminMiddleware, createMedicamento);
router.put('/:id', authMiddleware, adminMiddleware, updateMedicamento);
router.delete('/:id', authMiddleware, adminMiddleware, deleteMedicamento);

export default router;
