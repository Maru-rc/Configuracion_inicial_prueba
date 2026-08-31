/**
 * HTTP handlers for medicine stock management and inventory operations.
 */

import { Request, Response } from 'express';
import { CreateInventarioMedicamentoDto, UpdateInventarioMedicamentoDto } from '../dto/create_inventario_medicamento.dto';
import InventarioMedicamentoService from '../services/inventario_medicamento.service';
import MedicamentoService from '../services/medicamento.service';
import AlmacenService from '../services/almacen.service';

export const createInventarioMedicamento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const dto: CreateInventarioMedicamentoDto = req.body;

        if (!dto.medicamentoId || !dto.almacenId) {
            return res.status(400).json({ error: 'Debe indicar medicamento y almacén' });
        }

        const medicamento = await MedicamentoService.findById(Number(dto.medicamentoId));
        if (!medicamento) {
            return res.status(400).json({ error: 'El medicamento indicado no existe o está inactivo' });
        }

        const almacen = await AlmacenService.findById(Number(dto.almacenId));
        if (!almacen) {
            return res.status(400).json({ error: 'El almacén indicado no existe o está inactivo' });
        }

        const existing = await InventarioMedicamentoService.findByMedicamentoAndAlmacen(Number(dto.medicamentoId), Number(dto.almacenId));
        if (existing) {
            return res.status(400).json({ error: 'Ya existe un inventario para este medicamento en este almacén' });
        }

        if (!dto.cantidad || Number(dto.cantidad) < 0) {
            return res.status(400).json({ error: 'La cantidad debe ser mayor o igual a 0' });
        }

        const inventario = await InventarioMedicamentoService.create(dto);

        return res.status(201).json({
            id: inventario.getDataValue('id'),
            medicamentoId: inventario.getDataValue('medicamentoId'),
            almacenId: inventario.getDataValue('almacenId'),
            cantidad: inventario.getDataValue('cantidad'),
            stockMinimo: inventario.getDataValue('stockMinimo'),
            estaUsando: inventario.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getAllInventarioMedicamentos = async (req: Request, res: Response): Promise<Response> => {
    try {
        const inventario = await InventarioMedicamentoService.findAll();
        return res.status(200).json(inventario.map((item) => ({
            id: item.getDataValue('id'),
            medicamentoId: item.getDataValue('medicamentoId'),
            almacenId: item.getDataValue('almacenId'),
            cantidad: item.getDataValue('cantidad'),
            stockMinimo: item.getDataValue('stockMinimo'),
            estaUsando: item.getDataValue('estaUsando'),
        })));
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getInventarioMedicamentoById = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const item = await InventarioMedicamentoService.findById(id);
        if (!item) {
            return res.status(404).json({ error: 'Inventario no encontrado' });
        }

        return res.status(200).json({
            id: item.getDataValue('id'),
            medicamentoId: item.getDataValue('medicamentoId'),
            almacenId: item.getDataValue('almacenId'),
            cantidad: item.getDataValue('cantidad'),
            stockMinimo: item.getDataValue('stockMinimo'),
            estaUsando: item.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const updateInventarioMedicamento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const dto: UpdateInventarioMedicamentoDto = req.body;

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await InventarioMedicamentoService.findById(id);
        if (!existing) {
            return res.status(404).json({ error: 'Inventario no encontrado' });
        }

        if (dto.medicamentoId !== undefined) {
            const medicamento = await MedicamentoService.findById(Number(dto.medicamentoId));
            if (!medicamento) {
                return res.status(400).json({ error: 'El medicamento indicado no existe o está inactivo' });
            }
        }

        if (dto.almacenId !== undefined) {
            const almacen = await AlmacenService.findById(Number(dto.almacenId));
            if (!almacen) {
                return res.status(400).json({ error: 'El almacén indicado no existe o está inactivo' });
            }
        }

        if (dto.cantidad !== undefined && (Number(dto.cantidad) < 0 || !Number.isFinite(Number(dto.cantidad)))) {
            return res.status(400).json({ error: 'La cantidad no puede ser negativa' });
        }

        await InventarioMedicamentoService.update(id, dto);

        const updated = await InventarioMedicamentoService.findById(id);

        return res.status(200).json({
            id: updated?.getDataValue('id'),
            medicamentoId: updated?.getDataValue('medicamentoId'),
            almacenId: updated?.getDataValue('almacenId'),
            cantidad: updated?.getDataValue('cantidad'),
            stockMinimo: updated?.getDataValue('stockMinimo'),
            estaUsando: updated?.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const deleteInventarioMedicamento = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existing = await InventarioMedicamentoService.findById(id);
        if (!existing) {
            return res.status(404).json({ error: 'Inventario no encontrado' });
        }

        await InventarioMedicamentoService.softDelete(id);

        return res.status(200).json({
            message: 'Inventario desactivado correctamente',
            id,
            estaUsando: false,
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};
