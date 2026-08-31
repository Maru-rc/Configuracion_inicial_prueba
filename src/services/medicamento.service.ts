/**
 * Business logic for medicine catalog management.
 */

import { CreateMedicamentoDto, UpdateMedicamentoDto } from '../dto/create_medicamento.dto';
import medicamentoRepository from '../repositories/medicamento.repository';
import { MedicamentoModel, MedicamentoCreationAttributes } from '../models/medicamento.models';

class MedicamentoService {
    async create(dto: CreateMedicamentoDto): Promise<MedicamentoModel> {
        const data: MedicamentoCreationAttributes = {
            nombre: dto.nombre.trim(),
            estaUsando: dto.estaUsando ?? true,
        };

        if (dto.descripcion !== undefined) {
            data.descripcion = dto.descripcion.trim();
        }

        if (dto.presentacion !== undefined) {
            data.presentacion = dto.presentacion.trim();
        }

        if (dto.categoria !== undefined) {
            data.categoria = dto.categoria.trim();
        }

        return await medicamentoRepository.create(data);
    }

    async findAll(): Promise<MedicamentoModel[]> {
        return await medicamentoRepository.findAll();
    }

    async findById(id: number): Promise<MedicamentoModel | null> {
        return await medicamentoRepository.findById(id);
    }

    async findByIdIncludingInactive(id: number): Promise<MedicamentoModel | null> {
        return await medicamentoRepository.findByIdIncludingInactive(id);
    }

    async update(id: number, dto: UpdateMedicamentoDto): Promise<void> {
        const payload: Partial<UpdateMedicamentoDto> = {};

        if (dto.nombre !== undefined) payload.nombre = dto.nombre.trim();
        if (dto.descripcion !== undefined) payload.descripcion = dto.descripcion?.trim();
        if (dto.presentacion !== undefined) payload.presentacion = dto.presentacion?.trim();
        if (dto.categoria !== undefined) payload.categoria = dto.categoria?.trim();
        if (dto.estaUsando !== undefined) payload.estaUsando = dto.estaUsando;

        await medicamentoRepository.update(id, payload as any);
    }

    async softDelete(id: number): Promise<void> {
        await medicamentoRepository.softDelete(id);
    }
}

export default new MedicamentoService();
