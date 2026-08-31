import Clinic, { ClinicModel, ClinicCreationAttributes, ClinicAttributes } from '../models/clinic.models';

class ClinicRepository {
    async create(data: ClinicCreationAttributes): Promise<ClinicModel> {
        return await Clinic.create(data as ClinicAttributes);
    }

    async findAll(): Promise<ClinicModel[]> {
        return await Clinic.findAll();
    }

    async findById(id: number): Promise<ClinicModel | null> {
        return await Clinic.findByPk(id);
    }

    async findByNit(nit: string): Promise<ClinicModel | null> {
        return await Clinic.findOne({ where: { nit } });
    }
}

export default new ClinicRepository();
