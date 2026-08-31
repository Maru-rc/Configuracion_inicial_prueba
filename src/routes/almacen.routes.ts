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
 *           example: "Almacén Central"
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
 *     summary: Crea un nuevo almacén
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
 *         description: Almacén creado correctamente
 *       400:
 *         description: Datos inválidos
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *       500:
 *         description: Error interno del servidor
 *   get:
 *     summary: Lista los almacenes activos
 *     tags: [Almacenes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de almacenes
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *
 * /api/almacenes/{id}:
 *   get:
 *     summary: Obtiene un almacén por ID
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
 *         description: Almacén encontrado
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *       404:
 *         description: Almacén no encontrado
 *   put:
 *     summary: Actualiza un almacén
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
 *         description: Almacén actualizado
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *       404:
 *         description: Almacén no encontrado
 *   delete:
 *     summary: Desactiva un almacén sin eliminarlo de la base de datos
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
 *         description: Almacén desactivado correctamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Solo administradores
 *       404:
 *         description: Almacén no encontrado
 */
router.get('/', authMiddleware, adminMiddleware, getAllAlmacenes);
router.get('/:id', authMiddleware, adminMiddleware, getAlmacenById);
router.post('/', authMiddleware, adminMiddleware, createAlmacen);
router.put('/:id', authMiddleware, adminMiddleware, updateAlmacen);
router.delete('/:id', authMiddleware, adminMiddleware, deleteAlmacen);

export default router;
