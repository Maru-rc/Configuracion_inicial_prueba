/**
 * HTTP handlers for medicine catalog CRUD operations.
 */

import { Request, Response } from 'express';
import { CreateMedicamentoDto, UpdateMedicamentoDto } from '../dto/create_medicamento.dto';
import MedicamentoService from '../services/medicamento.service';

export const createMedicamento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const dto: CreateMedicamentoDto = req.body;

        if (!dto.nombre || !dto.nombre.trim()) {
            return res.status(400).json({ error: 'El nombre es obligatorio' });
        }

        const medicamento = await MedicamentoService.create(dto);

        return res.status(201).json({
            id: medicamento.getDataValue('id'),
            nombre: medicamento.getDataValue('nombre'),
            descripcion: medicamento.getDataValue('descripcion'),
            presentacion: medicamento.getDataValue('presentacion'),
            categoria: medicamento.getDataValue('categoria'),
            estaUsando: medicamento.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getAllMedicamentos = async (req: Request, res: Response): Promise<Response> => {
    try {
        const medicamentos = await MedicamentoService.findAll();

        return res.status(200).json(medicamentos.map((medicamento) => ({
            id: medicamento.getDataValue('id'),
            nombre: medicamento.getDataValue('nombre'),
            descripcion: medicamento.getDataValue('descripcion'),
            presentacion: medicamento.getDataValue('presentacion'),
            categoria: medicamento.getDataValue('categoria'),
            estaUsando: medicamento.getDataValue('estaUsando'),
        })));
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getMedicamentoById = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const medicamento = await MedicamentoService.findById(id);

        if (!medicamento) {
            return res.status(404).json({ error: 'Medicamento no encontrado' });
        }

        return res.status(200).json({
            id: medicamento.getDataValue('id'),
            nombre: medicamento.getDataValue('nombre'),
            descripcion: medicamento.getDataValue('descripcion'),
            presentacion: medicamento.getDataValue('presentacion'),
            categoria: medicamento.getDataValue('categoria'),
            estaUsando: medicamento.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const updateMedicamento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const dto: UpdateMedicamentoDto = req.body;

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await MedicamentoService.findByIdIncludingInactive(id);
        if (!existing) {
            return res.status(404).json({ error: 'Medicamento no encontrado' });
        }

        if (dto.nombre !== undefined && (!dto.nombre || !dto.nombre.trim())) {
            return res.status(400).json({ error: 'El nombre no puede estar vacío' });
        }

        await MedicamentoService.update(id, dto);

        const updated = await MedicamentoService.findByIdIncludingInactive(id);

        return res.status(200).json({
            id: updated?.getDataValue('id'),
            nombre: updated?.getDataValue('nombre'),
            descripcion: updated?.getDataValue('descripcion'),
            presentacion: updated?.getDataValue('presentacion'),
            categoria: updated?.getDataValue('categoria'),
            estaUsando: updated?.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const deleteMedicamento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await MedicamentoService.findByIdIncludingInactive(id);
        if (!existing) {
            return res.status(404).json({ error: 'Medicamento no encontrado' });
        }

        await MedicamentoService.softDelete(id);

        return res.status(200).json({
            message: 'Medicamento desactivado correctamente',
            id,
            estaUsando: false,
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};
