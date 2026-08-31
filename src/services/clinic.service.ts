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
        };

        return await clinicRepository.create(data);
    }

    async findAll(): Promise<ClinicModel[]> {
        return await clinicRepository.findAll();
    }

    async findById(id: number): Promise<ClinicModel | null> {
        return await clinicRepository.findById(id);
    }

    async findByNit(nit: string): Promise<ClinicModel | null> {
        return await clinicRepository.findByNit(nit.trim());
    }
}

export default new ClinicService();
