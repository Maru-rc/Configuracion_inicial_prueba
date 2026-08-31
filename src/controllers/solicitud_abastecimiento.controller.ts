/**
 * HTTP handlers for medicine replenishment request operations.
 *
 * This controller manages creation, listing, validation, approval, rejection,
 * delivery, and soft-deletion workflows for supply requests.
 */

import { Request, Response } from 'express';
import { CreateSolicitudAbastecimientoDto, UpdateSolicitudAbastecimientoDto } from '../dto/create_solicitud_abastecimiento.dto';
import SolicitudAbastecimientoService from '../services/solicitud_abastecimiento.service';
import clinicRepository from '../repositories/clinic.repository';

const mapSolicitudResponse = (solicitud: any) => ({
    id: solicitud.getDataValue('id'),
    clinicaId: solicitud.getDataValue('clinicaId'),
    medicamentoId: solicitud.getDataValue('medicamentoId'),
    almacenId: solicitud.getDataValue('almacenId'),
    cantidadSolicitada: solicitud.getDataValue('cantidadSolicitada'),
    observacion: solicitud.getDataValue('observacion'),
    estado: solicitud.getDataValue('estado'),
    estaUsando: solicitud.getDataValue('estaUsando'),
    createdAt: solicitud.getDataValue('createdAt'),
    updatedAt: solicitud.getDataValue('updatedAt'),
});

export const createSolicitudAbastecimiento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const dto: CreateSolicitudAbastecimientoDto = req.body;

        if (!dto.clinicaId) {
            return res.status(400).json({ error: 'Debe indicar la clínica' });
        }

        if (!dto.medicamentoId || !dto.almacenId) {
            return res.status(400).json({ error: 'Debe indicar medicamento y almacén' });
        }

        if (!dto.cantidadSolicitada || Number(dto.cantidadSolicitada) <= 0) {
            return res.status(400).json({ error: 'La cantidad solicitada debe ser mayor a 0' });
        }

        // Validate that the clinic exists.
        const clinica = await clinicRepository.findById(Number(dto.clinicaId));
        if (!clinica) {
            return res.status(404).json({ error: 'Clinic not found' });
        }

        const solicitud = await SolicitudAbastecimientoService.create(dto);

        return res.status(201).json(mapSolicitudResponse(solicitud));
    } catch (error: any) {
        return res.status(500).json({ error: 'Internal server error', details: error?.message || error });
    }
};

export const getAllSolicitudesAbastecimiento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const solicitudes = await SolicitudAbastecimientoService.findAll();

        return res.status(200).json(solicitudes.map(mapSolicitudResponse));
    } catch (error: any) {
        return res.status(500).json({ error: 'Internal server error', details: error?.message || error });
    }
};

export const getSolicitudAbastecimientoById = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'Invalid ID' });
        }

        const solicitud = await SolicitudAbastecimientoService.findById(id);
        if (!solicitud) {
            return res.status(404).json({ error: 'Supply request not found' });
        }

        return res.status(200).json(mapSolicitudResponse(solicitud));
    } catch (error: any) {
        return res.status(500).json({ error: 'Internal server error', details: error?.message || error });
    }
};

export const getSolicitudesByClinica = async (req: Request, res: Response): Promise<Response> => {
    try {
        const clinicaId = Number(req.params.clinicaId);

        if (!Number.isInteger(clinicaId) || clinicaId <= 0) {
            return res.status(400).json({ error: 'Invalid clinic ID' });
        }

        // Validate that the clinic exists.
        const clinica = await clinicRepository.findById(clinicaId);
        if (!clinica) {
            return res.status(404).json({ error: 'Clinic not found' });
        }

        const solicitudes = await SolicitudAbastecimientoService.findByClinicaId(clinicaId);

        return res.status(200).json({
            clinicaId,
            total: solicitudes.length,
            solicitudes: solicitudes.map(mapSolicitudResponse),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Internal server error', details: error?.message || error });
    }
};

export const getSolicitudesByClinicaAndEstado = async (req: Request, res: Response): Promise<Response> => {
    try {
        const clinicaId = Number(req.params.clinicaId);
        const estado = req.query.estado as string;

        if (!Number.isInteger(clinicaId) || clinicaId <= 0) {
            return res.status(400).json({ error: 'Invalid clinic ID' });
        }

        if (!estado || !['pendiente', 'aprobada', 'rechazada', 'entregada'].includes(estado)) {
            return res.status(400).json({ error: 'Invalid state. It must be: pendiente, aprobada, rechazada, or entregada' });
        }

        // Validate that the clinic exists.
        const clinica = await clinicRepository.findById(clinicaId);
        if (!clinica) {
            return res.status(404).json({ error: 'Clinic not found' });
        }

        const solicitudes = await SolicitudAbastecimientoService.findByClinicaIdAndEstado(clinicaId, estado);

        return res.status(200).json({
            clinicaId,
            estado,
            total: solicitudes.length,
            solicitudes: solicitudes.map(mapSolicitudResponse),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Internal server error', details: error?.message || error });
    }
};

export const updateSolicitudAbastecimiento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const dto: UpdateSolicitudAbastecimientoDto = req.body;

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await SolicitudAbastecimientoService.findById(id);
        if (!existing) {
            return res.status(404).json({ error: 'Solicitud no encontrada' });
        }

        if (dto.cantidadSolicitada !== undefined && (Number(dto.cantidadSolicitada) <= 0 || !Number.isFinite(Number(dto.cantidadSolicitada)))) {
            return res.status(400).json({ error: 'La cantidad solicitada debe ser mayor a 0' });
        }

        await SolicitudAbastecimientoService.update(id, dto);

        const updated = await SolicitudAbastecimientoService.findById(id);

        return res.status(200).json(mapSolicitudResponse(updated!));
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const aprobarSolicitud = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await SolicitudAbastecimientoService.findById(id);
        if (!existing) {
            return res.status(404).json({ error: 'Solicitud no encontrada' });
        }

        await SolicitudAbastecimientoService.aprobarSolicitud(id);

        const updated = await SolicitudAbastecimientoService.findById(id);

        return res.status(200).json({
            message: 'Solicitud aprobada correctamente',
            solicitud: mapSolicitudResponse(updated!),
        });
    } catch (error: any) {
        return res.status(400).json({ error: 'Error al aprobar solicitud', details: error?.message || error });
    }
};

export const rechazarSolicitud = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await SolicitudAbastecimientoService.findById(id);
        if (!existing) {
            return res.status(404).json({ error: 'Solicitud no encontrada' });
        }

        await SolicitudAbastecimientoService.rechazarSolicitud(id);

        const updated = await SolicitudAbastecimientoService.findById(id);

        return res.status(200).json({
            message: 'Solicitud rechazada correctamente',
            solicitud: mapSolicitudResponse(updated!),
        });
    } catch (error: any) {
        return res.status(400).json({ error: 'Error al rechazar solicitud', details: error?.message || error });
    }
};

export const entregarSolicitud = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await SolicitudAbastecimientoService.findById(id);
        if (!existing) {
            return res.status(404).json({ error: 'Solicitud no encontrada' });
        }

        await SolicitudAbastecimientoService.entregarSolicitud(id);

        const updated = await SolicitudAbastecimientoService.findById(id);

        return res.status(200).json({
            message: 'Solicitud entregada correctamente',
            solicitud: mapSolicitudResponse(updated!),
        });
    } catch (error: any) {
        return res.status(400).json({ error: 'Error al entregar solicitud', details: error?.message || error });
    }
};

export const deleteSolicitudAbastecimiento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await SolicitudAbastecimientoService.findById(id);
        if (!existing) {
            return res.status(404).json({ error: 'Solicitud no encontrada' });
        }

        await SolicitudAbastecimientoService.softDelete(id);

        return res.status(200).json({
            message: 'Solicitud desactivada correctamente',
            id,
            estaUsando: false,
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};
