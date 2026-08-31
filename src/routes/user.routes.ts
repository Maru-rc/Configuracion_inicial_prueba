import { Router } from 'express';
import { createUser } from '../controllers/user.controller';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     UserInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - rol
 *       properties:
 *         name:
 *           type: string
 *           example: Manuel Ruiz
 *         email:
 *           type: string
 *           format: email
 *           example: manuel@example.com
 *         password:
 *           type: string
 *           format: password
 *           example: MiClaveSegura123
 *         rol:
 *           type: string
 *           enum:
 *             - admin
 *             - gestor
 *           example: admin
 *
 * /api/users:
 *   post:
 *     summary: Crea un nuevo usuario
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente
 *       400:
 *         description: Faltan campos requeridos
 *       409:
 *         description: El email ya está registrado
 *       500:
 *         description: Error interno del servidor
 */
router.post('/', createUser);

export default router;