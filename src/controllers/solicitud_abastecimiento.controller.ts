import { Request, Response } from 'express';
import { CreateSolicitudAbastecimientoDto, UpdateSolicitudAbastecimientoDto } from '../dto/create_solicitud_abastecimiento.dto';
import SolicitudAbastecimientoService from '../services/solicitud_abastecimiento.service';

export const createSolicitudAbastecimiento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const dto: CreateSolicitudAbastecimientoDto = req.body;

        if (!dto.medicamentoId || !dto.almacenId) {
            return res.status(400).json({ error: 'Debe indicar medicamento y almacén' });
        }

        if (!dto.cantidadSolicitada || Number(dto.cantidadSolicitada) <= 0) {
            return res.status(400).json({ error: 'La cantidad solicitada debe ser mayor a 0' });
        }

        const solicitud = await SolicitudAbastecimientoService.create(dto);

        return res.status(201).json({
            id: solicitud.getDataValue('id'),
            medicamentoId: solicitud.getDataValue('medicamentoId'),
            almacenId: solicitud.getDataValue('almacenId'),
            cantidadSolicitada: solicitud.getDataValue('cantidadSolicitada'),
            observacion: solicitud.getDataValue('observacion'),
            estado: solicitud.getDataValue('estado'),
            estaUsando: solicitud.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getAllSolicitudesAbastecimiento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const solicitudes = await SolicitudAbastecimientoService.findAll();

        return res.status(200).json(solicitudes.map((solicitud) => ({
            id: solicitud.getDataValue('id'),
            medicamentoId: solicitud.getDataValue('medicamentoId'),
            almacenId: solicitud.getDataValue('almacenId'),
            cantidadSolicitada: solicitud.getDataValue('cantidadSolicitada'),
            observacion: solicitud.getDataValue('observacion'),
            estado: solicitud.getDataValue('estado'),
            estaUsando: solicitud.getDataValue('estaUsando'),
        })));
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getSolicitudAbastecimientoById = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const solicitud = await SolicitudAbastecimientoService.findById(id);
        if (!solicitud) {
            return res.status(404).json({ error: 'Solicitud no encontrada' });
        }

        return res.status(200).json({
            id: solicitud.getDataValue('id'),
            medicamentoId: solicitud.getDataValue('medicamentoId'),
            almacenId: solicitud.getDataValue('almacenId'),
            cantidadSolicitada: solicitud.getDataValue('cantidadSolicitada'),
            observacion: solicitud.getDataValue('observacion'),
            estado: solicitud.getDataValue('estado'),
            estaUsando: solicitud.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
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

        return res.status(200).json({
            id: updated?.getDataValue('id'),
            medicamentoId: updated?.getDataValue('medicamentoId'),
            almacenId: updated?.getDataValue('almacenId'),
            cantidadSolicitada: updated?.getDataValue('cantidadSolicitada'),
            observacion: updated?.getDataValue('observacion'),
            estado: updated?.getDataValue('estado'),
            estaUsando: updated?.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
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
