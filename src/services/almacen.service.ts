/**
 * Business logic related to warehouse operations.
 */

import { CreateAlmacenDto, UpdateAlmacenDto } from '../dto/create_almacen.dto';
import almacenRepository from '../repositories/almacen.repository';
import { AlmacenModel, AlmacenCreationAttributes } from '../models/almacen.models';

class AlmacenService {
    async create(dto: CreateAlmacenDto): Promise<AlmacenModel> {
        const data: AlmacenCreationAttributes = {
            nombre: dto.nombre.trim(),
            direccion: dto.direccion.trim(),
            capacidad: Number(dto.capacidad),
            estaUsando: dto.estaUsando ?? true,
        };

        return await almacenRepository.create(data);
    }

    async findAll(): Promise<AlmacenModel[]> {
        return await almacenRepository.findAll();
    }

    async findById(id: number): Promise<AlmacenModel | null> {
        return await almacenRepository.findById(id);
    }

    async findByIdIncludingInactive(id: number): Promise<AlmacenModel | null> {
        return await almacenRepository.findByIdIncludingInactive(id);
    }

    async update(id: number, dto: UpdateAlmacenDto): Promise<void> {
        const payload: Partial<UpdateAlmacenDto> = {};

        if (dto.nombre !== undefined) payload.nombre = dto.nombre.trim();
        if (dto.direccion !== undefined) payload.direccion = dto.direccion.trim();
        if (dto.capacidad !== undefined) payload.capacidad = Number(dto.capacidad);
        if (dto.estaUsando !== undefined) payload.estaUsando = dto.estaUsando;

        await almacenRepository.update(id, payload as any);
    }

    async softDelete(id: number): Promise<void> {
        await almacenRepository.softDelete(id);
    }
}

export default new AlmacenService();
