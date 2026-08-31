/**
 * Business logic for medicine inventory tracking.
 */

import { CreateInventarioMedicamentoDto, UpdateInventarioMedicamentoDto } from '../dto/create_inventario_medicamento.dto';
import inventarioMedicamentoRepository from '../repositories/inventario_medicamento.repository';
import { InventarioMedicamentoModel, InventarioMedicamentoCreationAttributes } from '../models/inventario_medicamento.models';

class InventarioMedicamentoService {
    async create(dto: CreateInventarioMedicamentoDto): Promise<InventarioMedicamentoModel> {
        const data: InventarioMedicamentoCreationAttributes = {
            medicamentoId: Number(dto.medicamentoId),
            almacenId: Number(dto.almacenId),
            cantidad: Number(dto.cantidad),
            stockMinimo: Number(dto.stockMinimo ?? 0),
            estaUsando: dto.estaUsando ?? true,
        };

        return await inventarioMedicamentoRepository.create(data);
    }

    async findAll(): Promise<InventarioMedicamentoModel[]> {
        return await inventarioMedicamentoRepository.findAll();
    }

    async findById(id: number): Promise<InventarioMedicamentoModel | null> {
        return await inventarioMedicamentoRepository.findById(id);
    }

    async findByMedicamentoAndAlmacen(medicamentoId: number, almacenId: number): Promise<InventarioMedicamentoModel | null> {
        return await inventarioMedicamentoRepository.findByMedicamentoAndAlmacen(medicamentoId, almacenId);
    }

    async update(id: number, dto: UpdateInventarioMedicamentoDto): Promise<void> {
        const payload: Partial<UpdateInventarioMedicamentoDto> = {};

        if (dto.medicamentoId !== undefined) payload.medicamentoId = Number(dto.medicamentoId);
        if (dto.almacenId !== undefined) payload.almacenId = Number(dto.almacenId);
        if (dto.cantidad !== undefined) payload.cantidad = Number(dto.cantidad);
        if (dto.stockMinimo !== undefined) payload.stockMinimo = Number(dto.stockMinimo);
        if (dto.estaUsando !== undefined) payload.estaUsando = dto.estaUsando;

        await inventarioMedicamentoRepository.update(id, payload as any);
    }

    async softDelete(id: number): Promise<void> {
        await inventarioMedicamentoRepository.softDelete(id);
    }
}

export default new InventarioMedicamentoService();
