import { Router } from 'express';
import { createInventarioMedicamento, deleteInventarioMedicamento, getAllInventarioMedicamentos, getInventarioMedicamentoById, updateInventarioMedicamento } from '../controllers/inventario_medicamento.controller';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     InventarioMedicamentoInput:
 *       type: object
 *       required:
 *         - medicamentoId
 *         - almacenId
 *         - cantidad
 *       properties:
 *         medicamentoId:
 *           type: integer
 *           example: 1
 *         almacenId:
 *           type: integer
 *           example: 1
 *         cantidad:
 *           type: integer
 *           example: 60
 *         stockMinimo:
 *           type: integer
 *           example: 10
 *         estaUsando:
 *           type: boolean
 *           example: true
 *
 * /api/inventario:
 *   post:
 *     summary: Register or update medicine inventory by warehouse
 *     tags: [Inventario]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InventarioMedicamentoInput'
 *   get:
 *     summary: List active inventory records
 *     tags: [Inventario]
 *     security:
 *       - bearerAuth: []
 *
 * /api/inventario/{id}:
 *   get:
 *     summary: Get an inventory record by ID
 *     tags: [Inventario]
 *     security:
 *       - bearerAuth: []
 *   put:
 *     summary: Update an inventory record
 *     tags: [Inventario]
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     summary: Deactivate an inventory record
 *     tags: [Inventario]
 *     security:
 *       - bearerAuth: []
 */
router.get('/', authMiddleware, adminMiddleware, getAllInventarioMedicamentos);
router.get('/:id', authMiddleware, adminMiddleware, getInventarioMedicamentoById);
router.post('/', authMiddleware, adminMiddleware, createInventarioMedicamento);
router.put('/:id', authMiddleware, adminMiddleware, updateInventarioMedicamento);
router.delete('/:id', authMiddleware, adminMiddleware, deleteInventarioMedicamento);

export default router;
