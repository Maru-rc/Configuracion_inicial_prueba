/**
 * Repository for warehouse persistence operations.
 */

import Almacen, { AlmacenModel, AlmacenCreationAttributes, AlmacenAttributes } from '../models/almacen.models';

/**
 * Encapsulates warehouse-related database operations.
 */
class AlmacenRepository {
    async create(data: AlmacenCreationAttributes): Promise<AlmacenModel> {
        return await Almacen.create(data as AlmacenAttributes);
    }

    async findAll(): Promise<AlmacenModel[]> {
        return await Almacen.findAll({ where: { estaUsando: true } });
    }

    async findById(id: number): Promise<AlmacenModel | null> {
        return await Almacen.findOne({
            where: {
                id,
                estaUsando: true,
            },
        });
    }

    async findByIdIncludingInactive(id: number): Promise<AlmacenModel | null> {
        return await Almacen.findByPk(id);
    }

    async update(id: number, data: Partial<AlmacenAttributes>): Promise<void> {
        await Almacen.update(data as any, { where: { id } });
    }

    async softDelete(id: number): Promise<void> {
        await Almacen.update({ estaUsando: false }, { where: { id } });
    }
}

export default new AlmacenRepository();
