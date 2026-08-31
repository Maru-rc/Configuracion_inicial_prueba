/**
 * Business logic related to clinic management.
 */

import { CreateClinicDto } from '../dto/create_clinic.dto';
import clinicRepository from '../repositories/clinic.repository';
import { ClinicModel, ClinicCreationAttributes } from '../models/clinic.models';

class ClinicService {
    async create(dto: CreateClinicDto): Promise<ClinicModel> {
        const data: ClinicCreationAttributes = {
            nit: dto.nit.trim(),
            name: dto.name.trim(),
            responsiblePerson: dto.responsiblePerson.trim(),
            city: dto.city.trim(),
            address: dto.address.trim(),
            estaUsando: true,
        };

        return await clinicRepository.create(data);
    }

    async findAll(): Promise<ClinicModel[]> {
        return await clinicRepository.findAll();
    }

    async findById(id: number): Promise<ClinicModel | null> {
        return await clinicRepository.findById(id);
    }

    async findByIdIncludingInactive(id: number): Promise<ClinicModel | null> {
        return await clinicRepository.findByIdIncludingInactive(id);
    }

    async findByNit(nit: string): Promise<ClinicModel | null> {
        return await clinicRepository.findByNit(nit.trim());
    }

    async update(id: number, data: Partial<ClinicModel>): Promise<void> {
        await clinicRepository.update(id, data as any);
    }

    async softDelete(id: number): Promise<void> {
        await clinicRepository.softDelete(id);
    }
}

export default new ClinicService();
