/**
 * Repository for medicine replenishment request persistence operations.
 */

import SolicitudAbastecimiento, { SolicitudAbastecimientoModel, SolicitudAbastecimientoCreationAttributes, SolicitudAbastecimientoAttributes } from '../models/solicitud_abastecimiento.models';
import Clinic from '../models/clinic.models';
import Medicamento from '../models/medicamento.models';
import Almacen from '../models/almacen.models';

/**
 * Encapsulates the access layer for supply request records and associated entities.
 */
class SolicitudAbastecimientoRepository {
    async create(data: SolicitudAbastecimientoCreationAttributes): Promise<SolicitudAbastecimientoModel> {
        return await SolicitudAbastecimiento.create(data as SolicitudAbastecimientoAttributes);
    }

    async findAll(): Promise<SolicitudAbastecimientoModel[]> {
        return await SolicitudAbastecimiento.findAll({
            where: { estaUsando: true },
            include: [
                { model: Clinic, as: 'clinica' },
                { model: Medicamento, as: 'medicamento' },
                { model: Almacen, as: 'almacen' }
            ]
        });
    }

    async findById(id: number): Promise<SolicitudAbastecimientoModel | null> {
        return await SolicitudAbastecimiento.findOne({
            where: { id, estaUsando: true },
            include: [
                { model: Clinic, as: 'clinica' },
                { model: Medicamento, as: 'medicamento' },
                { model: Almacen, as: 'almacen' }
            ]
        });
    }

    async findByClinicaId(clinicaId: number): Promise<SolicitudAbastecimientoModel[]> {
        return await SolicitudAbastecimiento.findAll({
            where: { clinicaId, estaUsando: true },
            include: [
                { model: Clinic, as: 'clinica' },
                { model: Medicamento, as: 'medicamento' },
                { model: Almacen, as: 'almacen' }
            ],
            order: [['createdAt', 'DESC']]
        });
    }

    async findByClinicaIdAndEstado(clinicaId: number, estado: string): Promise<SolicitudAbastecimientoModel[]> {
        return await SolicitudAbastecimiento.findAll({
            where: { clinicaId, estado, estaUsando: true },
            include: [
                { model: Clinic, as: 'clinica' },
                { model: Medicamento, as: 'medicamento' },
                { model: Almacen, as: 'almacen' }
            ],
            order: [['createdAt', 'DESC']]
        });
    }

    async update(id: number, data: Partial<SolicitudAbastecimientoAttributes>): Promise<void> {
        await SolicitudAbastecimiento.update(data as any, { where: { id } });
    }

    async softDelete(id: number): Promise<void> {
        await SolicitudAbastecimiento.update({ estaUsando: false }, { where: { id } });
    }
}

export default new SolicitudAbastecimientoRepository();
