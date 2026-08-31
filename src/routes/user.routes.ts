import { Router } from 'express';
import { createUser, getMe, loginUser } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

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
 *     LoginInput:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: manuel@example.com
 *         password:
 *           type: string
 *           format: password
 *           example: MiClaveSegura123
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
 *
 * /api/users/login:
 *   post:
 *     summary: Inicia sesión y devuelve un JWT
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginInput'
 *     responses:
 *       200:
 *         description: Login exitoso
 *       401:
 *         description: Credenciales inválidas
 *
 * /api/users/me:
 *   get:
 *     summary: Verifica el JWT del usuario autenticado
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: JWT válido y usuario autenticado
 *       401:
 *         description: Token faltante o inválido
 */
router.post('/', createUser);
router.post('/login', loginUser);
router.get('/me', authMiddleware, getMe);

export default router;