import { Router } from 'express';
import {
    createSolicitudAbastecimiento,
    deleteSolicitudAbastecimiento,
    getAllSolicitudesAbastecimiento,
    getSolicitudAbastecimientoById,
    updateSolicitudAbastecimiento,
    aprobarSolicitud,
    rechazarSolicitud,
    entregarSolicitud,
    getSolicitudesByClinica,
    getSolicitudesByClinicaAndEstado
} from '../controllers/solicitud_abastecimiento.controller';
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     SolicitudAbastecimientoInput:
 *       type: object
 *       required:
 *         - clinicaId
 *         - medicamentoId
 *         - almacenId
 *         - cantidadSolicitada
 *       properties:
 *         clinicaId:
 *           type: integer
 *           example: 1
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
 *           example: "Urgent supply request"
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
 *     summary: Create a supply request assigned to a clinic and warehouse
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
 *     summary: List active supply requests
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/solicitudes-abastecimiento/{id}:
 *   get:
 *     summary: Get a supply request by ID
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *   put:
 *     summary: Update a supply request
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *   delete:
 *     summary: Deactivate a supply request
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/solicitudes-abastecimiento/{id}/aprobar:
 *   put:
 *     summary: Approve a supply request and update inventory
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/solicitudes-abastecimiento/{id}/rechazar:
 *   put:
 *     summary: Reject a supply request
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/solicitudes-abastecimiento/{id}/entregar:
 *   put:
 *     summary: Mark a supply request as delivered
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/clinicas/{clinicaId}/solicitudes-abastecimiento:
 *   get:
 *     summary: List the supply request history for a clinic
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: clinicaId
 *         required: true
 *         schema:
 *           type: integer
 *
 * /api/clinicas/{clinicaId}/solicitudes-abastecimiento/estado/{estado}:
 *   get:
 *     summary: Filter a clinic supply requests by state
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: clinicaId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: estado
 *         required: true
 *         schema:
 *           type: string
 *           enum:
 *             - pendiente
 *             - aprobada
 *             - rechazada
 *             - entregada
 */

router.get('/', authMiddleware, adminMiddleware, getAllSolicitudesAbastecimiento);
router.post('/', authMiddleware, adminMiddleware, createSolicitudAbastecimiento);

// Routes for clinic request history (must be placed before routes using :id)
router.get('/clinica/:clinicaId/estado', authMiddleware, adminMiddleware, getSolicitudesByClinicaAndEstado);
router.get('/clinica/:clinicaId', authMiddleware, adminMiddleware, getSolicitudesByClinica);

// Specific status-change routes (must be placed before generic :id routes)
router.put('/:id/aprobar', authMiddleware, adminMiddleware, aprobarSolicitud);
router.put('/:id/rechazar', authMiddleware, adminMiddleware, rechazarSolicitud);
router.put('/:id/entregar', authMiddleware, adminMiddleware, entregarSolicitud);

// Generic :id routes (must stay last)
router.get('/:id', authMiddleware, adminMiddleware, getSolicitudAbastecimientoById);
router.put('/:id', authMiddleware, adminMiddleware, updateSolicitudAbastecimiento);
router.delete('/:id', authMiddleware, adminMiddleware, deleteSolicitudAbastecimiento);

export default router;
