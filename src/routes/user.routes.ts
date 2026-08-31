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
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Missing required fields
 *       409:
 *         description: Email already registered
 *       500:
 *         description: Internal server error
 *
 * /api/users/login:
 *   post:
 *     summary: Authenticate a user and return a JWT
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginInput'
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 *
 * /api/users/me:
 *   get:
 *     summary: Validate the authenticated user's JWT
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: JWT valid and user authenticated
 *       401:
 *         description: Missing or invalid token
 */
router.post('/', createUser);
router.post('/login', loginUser);
router.get('/me', authMiddleware, getMe);

export default router;