/**
 * Shared OpenAPI definitions for authentication-related payloads.
 *
 * The main endpoint descriptions are maintained in the route files as inline
 * Swagger annotations. This file only centralizes reusable schema definitions.
 */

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
 *           description: JWT used for Bearer authentication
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
 *       description: Invalid request (400)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           examples:
 *             missing_fields:
 *               value:
 *                 message: "Missing required fields: email, password"
 *     Unauthorized:
 *       description: Missing or invalid token (401)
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
 *       description: Access denied (403)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           examples:
 *             revoked:
 *               value:
 *                 message: "Token revoked"
 *     TokenExpired:
 *       description: Expired token (401)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 *           examples:
 *             expired:
 *               value:
 *                 message: "Token expired"
 *     InternalError:
 *       description: Internal server error (500)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * Swagger file intentionally left without endpoints.
 * The active Swagger routes are defined in `src/routes/*.ts`.
 */
