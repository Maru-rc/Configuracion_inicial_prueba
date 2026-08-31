/**
 * HTTP handlers for clinic CRUD operations.
 */

import { Request, Response } from 'express';
import { CreateClinicDto } from '../dto/create_clinic.dto';
import ClinicService from '../services/clinic.service';

export const createClinic = async (req: Request, res: Response): Promise<Response> => {
    try {
        const dto: CreateClinicDto = req.body;

        if (!dto.nit || !dto.nit.trim()) {
            return res.status(400).json({ error: 'El NIT es obligatorio' });
        }

        if (!dto.name || !dto.name.trim()) {
            return res.status(400).json({ error: 'El nombre es obligatorio' });
        }

        if (!dto.responsiblePerson || !dto.responsiblePerson.trim()) {
            return res.status(400).json({ error: 'La persona responsable es obligatoria' });
        }

        if (!dto.city || !dto.city.trim()) {
            return res.status(400).json({ error: 'La ciudad es obligatoria' });
        }

        if (!dto.address || !dto.address.trim()) {
            return res.status(400).json({ error: 'La dirección es obligatoria' });
        }

        const existingClinic = await ClinicService.findByNit(dto.nit);
        if (existingClinic) {
            return res.status(400).json({ error: 'Ya existe una clínica con ese NIT' });
        }

        const clinic = await ClinicService.create(dto);

        return res.status(201).json({
            id: clinic.getDataValue('id'),
            nit: clinic.getDataValue('nit'),
            name: clinic.getDataValue('name'),
            responsiblePerson: clinic.getDataValue('responsiblePerson'),
            city: clinic.getDataValue('city'),
            address: clinic.getDataValue('address'),
            estaUsando: clinic.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getAllClinics = async (req: Request, res: Response): Promise<Response> => {
    try {
        const clinics = await ClinicService.findAll();
        return res.status(200).json(clinics.map((clinic) => ({
            id: clinic.getDataValue('id'),
            nit: clinic.getDataValue('nit'),
            name: clinic.getDataValue('name'),
            responsiblePerson: clinic.getDataValue('responsiblePerson'),
            city: clinic.getDataValue('city'),
            address: clinic.getDataValue('address'),
            estaUsando: clinic.getDataValue('estaUsando'),
        })));
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getClinicById = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const clinic = await ClinicService.findById(id);

        if (!clinic) {
            return res.status(404).json({ error: 'Clínica no encontrada' });
        }

        return res.status(200).json({
            id: clinic.getDataValue('id'),
            nit: clinic.getDataValue('nit'),
            name: clinic.getDataValue('name'),
            responsiblePerson: clinic.getDataValue('responsiblePerson'),
            city: clinic.getDataValue('city'),
            address: clinic.getDataValue('address'),
            estaUsando: clinic.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const updateClinic = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const dto = req.body;

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existingClinic = await ClinicService.findByIdIncludingInactive(id);
        if (!existingClinic) {
            return res.status(404).json({ error: 'Clínica no encontrada' });
        }

        if (dto.name !== undefined && (!dto.name || !dto.name.trim())) {
            return res.status(400).json({ error: 'El nombre no puede estar vacío' });
        }

        if (dto.nit !== undefined && (!dto.nit || !dto.nit.trim())) {
            return res.status(400).json({ error: 'El NIT no puede estar vacío' });
        }

        await ClinicService.update(id, dto);

        const updatedClinic = await ClinicService.findByIdIncludingInactive(id);

        return res.status(200).json({
            id: updatedClinic?.getDataValue('id'),
            nit: updatedClinic?.getDataValue('nit'),
            name: updatedClinic?.getDataValue('name'),
            responsiblePerson: updatedClinic?.getDataValue('responsiblePerson'),
            city: updatedClinic?.getDataValue('city'),
            address: updatedClinic?.getDataValue('address'),
            estaUsando: updatedClinic?.getDataValue('estaUsando'),
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const deleteClinic = async (req: Request, res: Response): Promise<Response> => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const existingClinic = await ClinicService.findByIdIncludingInactive(id);
        if (!existingClinic) {
            return res.status(404).json({ error: 'Clínica no encontrada' });
        }

        await ClinicService.softDelete(id);

        return res.status(200).json({
            message: 'Clínica desactivada correctamente',
            id,
            estaUsando: false,
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};
