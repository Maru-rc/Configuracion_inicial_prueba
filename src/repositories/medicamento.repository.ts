/**
 * Repository for medication persistence operations.
 */

import Medicamento, { MedicamentoModel, MedicamentoCreationAttributes, MedicamentoAttributes } from '../models/medicamento.models';

/**
 * Encapsulates database access for medication records.
 */
class MedicamentoRepository {
    async create(data: MedicamentoCreationAttributes): Promise<MedicamentoModel> {
        return await Medicamento.create(data as MedicamentoAttributes);
    }

    async findAll(): Promise<MedicamentoModel[]> {
        return await Medicamento.findAll({ where: { estaUsando: true } });
    }

    async findById(id: number): Promise<MedicamentoModel | null> {
        return await Medicamento.findOne({ where: { id, estaUsando: true } });
    }

    async findByIdIncludingInactive(id: number): Promise<MedicamentoModel | null> {
        return await Medicamento.findByPk(id);
    }

    async update(id: number, data: Partial<MedicamentoAttributes>): Promise<void> {
        await Medicamento.update(data as any, { where: { id } });
    }

    async softDelete(id: number): Promise<void> {
        await Medicamento.update({ estaUsando: false }, { where: { id } });
    }
}

export default new MedicamentoRepository();
