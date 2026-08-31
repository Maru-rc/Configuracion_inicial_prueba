/**
 * HTTP handlers for warehouse CRUD operations.
 */

import { Request, Response } from 'express';
import { CreateAlmacenDto, UpdateAlmacenDto } from '../dto/create_almacen.dto';
import AlmacenService from '../services/almacen.service';

export const createAlmacen = async (req: Request, res: Response): Promise<Response> => {
    try {
        const dto: CreateAlmacenDto = req.body;

        if (!dto.nombre || !dto.nombre.trim()) {
            return res.status(400).json({ error: 'El nombre es obligatorio' });
        }

        if (!dto.direccion || !dto.direccion.trim()) {
            return res.status(400).json({ error: 'La dirección es obligatoria' });
        }

        if (!dto.capacidad || Number(dto.capacidad) <= 0) {
            return res.status(400).json({ error: 'La capacidad debe ser mayor a 0' });
        }

        const almacen = await AlmacenService.create(dto);

        return res.status(201).json({
            id: almacen.getDataValue('id'),
            nombre: almacen.getDataValue('nombre'),
            direccion: almacen.getDataValue('direccion'),
            capacidad: almacen.getDataValue('capacidad'),
            estaUsando: almacen.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getAllAlmacenes = async (req: Request, res: Response): Promise<Response> => {
    try {
        const almacenes = await AlmacenService.findAll();
        return res.status(200).json(almacenes.map((almacen) => ({
            id: almacen.getDataValue('id'),
            nombre: almacen.getDataValue('nombre'),
            direccion: almacen.getDataValue('direccion'),
            capacidad: almacen.getDataValue('capacidad'),
            estaUsando: almacen.getDataValue('estaUsando'),
        })));
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getAlmacenById = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const almacen = await AlmacenService.findById(id);

        if (!almacen) {
            return res.status(404).json({ error: 'Almacén no encontrado' });
        }

        return res.status(200).json({
            id: almacen.getDataValue('id'),
            nombre: almacen.getDataValue('nombre'),
            direccion: almacen.getDataValue('direccion'),
            capacidad: almacen.getDataValue('capacidad'),
            estaUsando: almacen.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const updateAlmacen = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const dto: UpdateAlmacenDto = req.body;

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existingAlmacen = await AlmacenService.findByIdIncludingInactive(id);
        if (!existingAlmacen) {
            return res.status(404).json({ error: 'Almacén no encontrado' });
        }

        if (dto.nombre !== undefined && (!dto.nombre || !dto.nombre.trim())) {
            return res.status(400).json({ error: 'El nombre no puede estar vacío' });
        }

        if (dto.direccion !== undefined && (!dto.direccion || !dto.direccion.trim())) {
            return res.status(400).json({ error: 'La dirección no puede estar vacía' });
        }

        if (dto.capacidad !== undefined && (Number(dto.capacidad) <= 0 || !Number.isFinite(Number(dto.capacidad)))) {
            return res.status(400).json({ error: 'La capacidad debe ser mayor a 0' });
        }

        await AlmacenService.update(id, dto);

        const updatedAlmacen = await AlmacenService.findByIdIncludingInactive(id);

        return res.status(200).json({
            id: updatedAlmacen?.getDataValue('id'),
            nombre: updatedAlmacen?.getDataValue('nombre'),
            direccion: updatedAlmacen?.getDataValue('direccion'),
            capacidad: updatedAlmacen?.getDataValue('capacidad'),
            estaUsando: updatedAlmacen?.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const deleteAlmacen = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existingAlmacen = await AlmacenService.findByIdIncludingInactive(id);
        if (!existingAlmacen) {
            return res.status(404).json({ error: 'Almacén no encontrado' });
        }

        await AlmacenService.softDelete(id);

        return res.status(200).json({
            message: 'Almacén desactivado correctamente',
            id,
            estaUsando: false,
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};
