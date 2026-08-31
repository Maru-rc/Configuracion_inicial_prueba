/**
 * @openapi
 * components:
 *   schemas:
 *     UserRegister:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: user@example.com
 *         password:
 *           type: string
 *           format: password
 *           example: strongPassword123
 *     TokenResponse:
 *       type: object
 *       properties:
 *         token:
 *           type: string
 *           description: JWT para autenticación Bearer
 *           example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *         details:
 *           type: object
 *   responses:
 *     BadRequest:
 *       description: Petición inválida (400)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           examples:
 *             missing_fields:
 *               value:
 *                 message: "Missing required fields: email, password"
 *     Unauthorized:
 *       description: Token ausente o inválido (401)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           examples:
 *             no_token:
 *               value:
 *                 message: "No token provided"
 *             invalid_token:
 *               value:
 *                 message: "Invalid token"
 *     Forbidden:
 *       description: Acceso denegado (403)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           examples:
 *             revoked:
 *               value:
 *                 message: "Token revoked"
 *     TokenExpired:
 *       description: Token expirado (401)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           examples:
 *             expired:
 *               value:
 *                 message: "Token expired"
 *     InternalError:
 *       description: Error interno del servidor (500)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *
 */

/**
 * Swagger file intentionally left without endpoints.
 * The only active Swagger endpoint is defined in `src/routes/user.routes.ts`.
 */
