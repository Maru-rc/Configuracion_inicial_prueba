import SolicitudAbastecimiento, { SolicitudAbastecimientoModel, SolicitudAbastecimientoCreationAttributes, SolicitudAbastecimientoAttributes } from '../models/solicitud_abastecimiento.models';

class SolicitudAbastecimientoRepository {
    async create(data: SolicitudAbastecimientoCreationAttributes): Promise<SolicitudAbastecimientoModel> {
        return await SolicitudAbastecimiento.create(data as SolicitudAbastecimientoAttributes);
    }

    async findAll(): Promise<SolicitudAbastecimientoModel[]> {
        return await SolicitudAbastecimiento.findAll({ where: { estaUsando: true } });
    }

    async findById(id: number): Promise<SolicitudAbastecimientoModel | null> {
        return await SolicitudAbastecimiento.findOne({ where: { id, estaUsando: true } });
    }

    async update(id: number, data: Partial<SolicitudAbastecimientoAttributes>): Promise<void> {
        await SolicitudAbastecimiento.update(data as any, { where: { id } });
    }

    async softDelete(id: number): Promise<void> {
        await SolicitudAbastecimiento.update({ estaUsando: false }, { where: { id } });
    }
}

export default new SolicitudAbastecimientoRepository();
