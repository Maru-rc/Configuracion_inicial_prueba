/**
 * Repository for clinic persistence operations.
 */

import Clinic, { ClinicModel, ClinicCreationAttributes, ClinicAttributes } from '../models/clinic.models';

/**
 * Encapsulates database access for clinic records.
 */
class ClinicRepository {
    async create(data: ClinicCreationAttributes): Promise<ClinicModel> {
        return await Clinic.create(data as ClinicAttributes);
    }

    async findAll(): Promise<ClinicModel[]> {
        return await Clinic.findAll({ where: { estaUsando: true } });
    }

    async findById(id: number): Promise<ClinicModel | null> {
        return await Clinic.findOne({
            where: {
                id,
                estaUsando: true,
            },
        });
    }

    async findByIdIncludingInactive(id: number): Promise<ClinicModel | null> {
        return await Clinic.findByPk(id);
    }

    async findByNit(nit: string): Promise<ClinicModel | null> {
        return await Clinic.findOne({ where: { nit } });
    }

    async update(id: number, data: Partial<ClinicAttributes>): Promise<void> {
        await Clinic.update(data as any, { where: { id } });
    }

    async softDelete(id: number): Promise<void> {
        await Clinic.update({ estaUsando: false }, { where: { id } });
    }
}

export default new ClinicRepository();
