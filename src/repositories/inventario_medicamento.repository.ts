/**
 * Repository for medicine inventory persistence operations.
 */

import InventarioMedicamento, { InventarioMedicamentoModel, InventarioMedicamentoCreationAttributes, InventarioMedicamentoAttributes } from '../models/inventario_medicamento.models';

/**
 * Encapsulates stock-related database queries and updates.
 */
class InventarioMedicamentoRepository {
    async create(data: InventarioMedicamentoCreationAttributes): Promise<InventarioMedicamentoModel> {
        return await InventarioMedicamento.create(data as InventarioMedicamentoAttributes);
    }

    async findAll(): Promise<InventarioMedicamentoModel[]> {
        return await InventarioMedicamento.findAll({ where: { estaUsando: true } });
    }

    async findById(id: number): Promise<InventarioMedicamentoModel | null> {
        return await InventarioMedicamento.findOne({ where: { id, estaUsando: true } });
    }

    async findByMedicamentoAndAlmacen(medicamentoId: number, almacenId: number): Promise<InventarioMedicamentoModel | null> {
        return await InventarioMedicamento.findOne({ where: { medicamentoId, almacenId, estaUsando: true } });
    }

    async update(id: number, data: Partial<InventarioMedicamentoAttributes>): Promise<void> {
        await InventarioMedicamento.update(data as any, { where: { id } });
    }

    async softDelete(id: number): Promise<void> {
        await InventarioMedicamento.update({ estaUsando: false }, { where: { id } });
    }
}

export default new InventarioMedicamentoRepository();
