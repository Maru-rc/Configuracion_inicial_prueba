import { Router } from 'express';
import { createSolicitudAbastecimiento, deleteSolicitudAbastecimiento, getAllSolicitudesAbastecimiento, getSolicitudAbastecimientoById, updateSolicitudAbastecimiento } from '../controllers/solicitud_abastecimiento.controller';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     SolicitudAbastecimientoInput:
 *       type: object
 *       required:
 *         - medicamentoId
 *         - almacenId
 *         - cantidadSolicitada
 *       properties:
 *         medicamentoId:
 *           type: integer
 *           example: 1
 *         almacenId:
 *           type: integer
 *           example: 1
 *         cantidadSolicitada:
 *           type: integer
 *           example: 50
 *         observacion:
 *           type: string
 *           example: "Pedido urgente"
 *         estado:
 *           type: string
 *           enum:
 *             - pendiente
 *             - aprobada
 *             - rechazada
 *             - entregada
 *           example: pendiente
 *         estaUsando:
 *           type: boolean
 *           example: true
 *
 * /api/solicitudes-abastecimiento:
 *   post:
 *     summary: Crea una solicitud de abastecimiento asignada a un almacén
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SolicitudAbastecimientoInput'
 *   get:
 *     summary: Lista solicitudes activas
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/solicitudes-abastecimiento/{id}:
 *   get:
 *     summary: Obtiene una solicitud por ID
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *   put:
 *     summary: Actualiza una solicitud de abastecimiento
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     summary: Desactiva una solicitud
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 */
router.get('/', authMiddleware, adminMiddleware, getAllSolicitudesAbastecimiento);
router.get('/:id', authMiddleware, adminMiddleware, getSolicitudAbastecimientoById);
router.post('/', authMiddleware, adminMiddleware, createSolicitudAbastecimiento);
router.put('/:id', authMiddleware, adminMiddleware, updateSolicitudAbastecimiento);
router.delete('/:id', authMiddleware, adminMiddleware, deleteSolicitudAbastecimiento);

export default router;
