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
 *     summary: Crea una solicitud de abastecimiento asignada a una clínica y almacén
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
 *
 * /api/solicitudes-abastecimiento/{id}/aprobar:
 *   put:
 *     summary: Aprueba una solicitud de abastecimiento y actualiza el inventario
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/solicitudes-abastecimiento/{id}/rechazar:
 *   put:
 *     summary: Rechaza una solicitud de abastecimiento
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/solicitudes-abastecimiento/{id}/entregar:
 *   put:
 *     summary: Marca una solicitud como entregada
 *     tags: [SolicitudesAbastecimiento]
 *     security:
 *       - bearerAuth: []
 *
 * /api/clinicas/{clinicaId}/solicitudes-abastecimiento:
 *   get:
 *     summary: Lista historial de solicitudes de abastecimiento para una clínica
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
 *     summary: Filtra solicitudes de una clínica por estado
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

// Rutas para historial de solicitudes por clínica (deben ir ANTES de las rutas con :id)
router.get('/clinica/:clinicaId/estado', authMiddleware, adminMiddleware, getSolicitudesByClinicaAndEstado);
router.get('/clinica/:clinicaId', authMiddleware, adminMiddleware, getSolicitudesByClinica);

// Rutas específicas para cambiar estado (deben ir ANTES de las rutas genéricas con :id)
router.put('/:id/aprobar', authMiddleware, adminMiddleware, aprobarSolicitud);
router.put('/:id/rechazar', authMiddleware, adminMiddleware, rechazarSolicitud);
router.put('/:id/entregar', authMiddleware, adminMiddleware, entregarSolicitud);

// Rutas genéricas con :id (van últimas)
router.get('/:id', authMiddleware, adminMiddleware, getSolicitudAbastecimientoById);
router.put('/:id', authMiddleware, adminMiddleware, updateSolicitudAbastecimiento);
router.delete('/:id', authMiddleware, adminMiddleware, deleteSolicitudAbastecimiento);

export default router;
