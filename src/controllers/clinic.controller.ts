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
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};
