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
 *           example: "Analgesic and antipyretic"
 *         presentacion:
 *           type: string
 *           example: "500 mg tablets"
 *         categoria:
 *           type: string
 *           example: "Analgesic"
 *         estaUsando:
 *           type: boolean
 *           example: true
 *
 * /api/medicamentos:
 *   post:
 *     summary: Create a medicine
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
 *         description: Medicine created successfully
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *
 *   get:
 *     summary: List active medicines
 *     tags: [Medicamentos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of active medicines
 *
 * /api/medicamentos/{id}:
 *   get:
 *     summary: Get a medicine by ID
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
 *     summary: Update a medicine
 *     tags: [Medicamentos]
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     summary: Deactivate a medicine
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
