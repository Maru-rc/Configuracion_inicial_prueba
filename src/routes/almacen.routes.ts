import { Router } from 'express';
import { createAlmacen, deleteAlmacen, getAlmacenById, getAllAlmacenes, updateAlmacen } from '../controllers/almacen.controller';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     AlmacenInput:
 *       type: object
 *       required:
 *         - nombre
 *         - direccion
 *         - capacidad
 *       properties:
 *         nombre:
 *           type: string
 *           example: "Central Warehouse"
 *         direccion:
 *           type: string
 *           example: "Cra 15 # 20-40"
 *         capacidad:
 *           type: integer
 *           example: 150
 *         estaUsando:
 *           type: boolean
 *           example: true
 *
 * /api/almacenes:
 *   post:
 *     summary: Create a new warehouse
 *     tags: [Almacenes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlmacenInput'
 *     responses:
 *       201:
 *         description: Warehouse created successfully
 *       400:
 *         description: Invalid data
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *       500:
 *         description: Internal server error
 *   get:
 *     summary: List active warehouses
 *     tags: [Almacenes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Warehouses list
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *
 * /api/almacenes/{id}:
 *   get:
 *     summary: Get a warehouse by ID
 *     tags: [Almacenes]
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
 *         description: Warehouse found
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Warehouse not found
 *   put:
 *     summary: Update a warehouse
 *     tags: [Almacenes]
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
 *             $ref: '#/components/schemas/AlmacenInput'
 *     responses:
 *       200:
 *         description: Warehouse updated
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Warehouse not found
 *   delete:
 *     summary: Deactivate a warehouse without removing it from the database
 *     tags: [Almacenes]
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
 *         description: Warehouse deactivated successfully
 *       401:
 *         description: Not authenticated
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Warehouse not found
 */
router.get('/', authMiddleware, adminMiddleware, getAllAlmacenes);
router.get('/:id', authMiddleware, adminMiddleware, getAlmacenById);
router.post('/', authMiddleware, adminMiddleware, createAlmacen);
router.put('/:id', authMiddleware, adminMiddleware, updateAlmacen);
router.delete('/:id', authMiddleware, adminMiddleware, deleteAlmacen);

export default router;
