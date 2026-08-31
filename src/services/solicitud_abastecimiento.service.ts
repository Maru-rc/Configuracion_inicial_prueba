/**
 * Business logic for medicine replenishment requests.
 *
 * This service coordinates request lifecycle transitions and updates the
 * corresponding inventory when a request is approved.
 */

import { CreateSolicitudAbastecimientoDto, UpdateSolicitudAbastecimientoDto } from '../dto/create_solicitud_abastecimiento.dto';
import solicitudAbastecimientoRepository from '../repositories/solicitud_abastecimiento.repository';
import inventarioMedicamentoRepository from '../repositories/inventario_medicamento.repository';
import clinicRepository from '../repositories/clinic.repository';
import { SolicitudAbastecimientoModel, SolicitudAbastecimientoCreationAttributes } from '../models/solicitud_abastecimiento.models';

class SolicitudAbastecimientoService {
    async create(dto: CreateSolicitudAbastecimientoDto): Promise<SolicitudAbastecimientoModel> {
        const data: SolicitudAbastecimientoCreationAttributes = {
            clinicaId: Number(dto.clinicaId),
            medicamentoId: Number(dto.medicamentoId),
            almacenId: Number(dto.almacenId),
            cantidadSolicitada: Number(dto.cantidadSolicitada),
            estado: dto.estado ?? 'pendiente',
            estaUsando: dto.estaUsando ?? true,
        };

        if (dto.observacion !== undefined) {
            data.observacion = dto.observacion.trim();
        }

        return await solicitudAbastecimientoRepository.create(data);
    }

    async findAll(): Promise<SolicitudAbastecimientoModel[]> {
        return await solicitudAbastecimientoRepository.findAll();
    }

    async findById(id: number): Promise<SolicitudAbastecimientoModel | null> {
        return await solicitudAbastecimientoRepository.findById(id);
    }

    async findByClinicaId(clinicaId: number): Promise<SolicitudAbastecimientoModel[]> {
        return await solicitudAbastecimientoRepository.findByClinicaId(clinicaId);
    }

    async findByClinicaIdAndEstado(clinicaId: number, estado: string): Promise<SolicitudAbastecimientoModel[]> {
        return await solicitudAbastecimientoRepository.findByClinicaIdAndEstado(clinicaId, estado);
    }

    async update(id: number, dto: UpdateSolicitudAbastecimientoDto): Promise<void> {
        const payload: Partial<UpdateSolicitudAbastecimientoDto> = {};

        if (dto.clinicaId !== undefined) payload.clinicaId = Number(dto.clinicaId);
        if (dto.medicamentoId !== undefined) payload.medicamentoId = Number(dto.medicamentoId);
        if (dto.almacenId !== undefined) payload.almacenId = Number(dto.almacenId);
        if (dto.cantidadSolicitada !== undefined) payload.cantidadSolicitada = Number(dto.cantidadSolicitada);
        if (dto.observacion !== undefined) payload.observacion = dto.observacion?.trim();
        if (dto.estado !== undefined) payload.estado = dto.estado;
        if (dto.estaUsando !== undefined) payload.estaUsando = dto.estaUsando;

        await solicitudAbastecimientoRepository.update(id, payload as any);
    }

    async aprobarSolicitud(id: number): Promise<void> {
        const solicitud = await solicitudAbastecimientoRepository.findById(id);
        if (!solicitud) {
            throw new Error('Solicitud no encontrada');
        }

        if (solicitud.getDataValue('estado') !== 'pendiente') {
            throw new Error('Solo se pueden aprobar solicitudes en estado pendiente');
        }

        // Actualizar estado de solicitud a aprobada
        await solicitudAbastecimientoRepository.update(id, { estado: 'aprobada' });

        // Actualizar inventario
        const medicamentoId = solicitud.getDataValue('medicamentoId') as number;
        const almacenId = solicitud.getDataValue('almacenId') as number;
        const cantidadSolicitada = solicitud.getDataValue('cantidadSolicitada') as number;

        const inventario = await inventarioMedicamentoRepository.findByMedicamentoAndAlmacen(medicamentoId, almacenId);
        if (inventario) {
            const cantidadActual = inventario.getDataValue('cantidad');
            const nuevaCantidad = cantidadActual + cantidadSolicitada;
            await inventarioMedicamentoRepository.update(inventario.getDataValue('id') as number, { cantidad: nuevaCantidad });
        }
    }

    async rechazarSolicitud(id: number): Promise<void> {
        const solicitud = await solicitudAbastecimientoRepository.findById(id);
        if (!solicitud) {
            throw new Error('Solicitud no encontrada');
        }

        if (solicitud.getDataValue('estado') !== 'pendiente') {
            throw new Error('Solo se pueden rechazar solicitudes en estado pendiente');
        }

        await solicitudAbastecimientoRepository.update(id, { estado: 'rechazada' });
    }

    async entregarSolicitud(id: number): Promise<void> {
        const solicitud = await solicitudAbastecimientoRepository.findById(id);
        if (!solicitud) {
            throw new Error('Solicitud no encontrada');
        }

        const estado = solicitud.getDataValue('estado');
        if (estado !== 'aprobada') {
            throw new Error('Solo se pueden entregar solicitudes aprobadas');
        }

        await solicitudAbastecimientoRepository.update(id, { estado: 'entregada' });
    }

    async softDelete(id: number): Promise<void> {
        await solicitudAbastecimientoRepository.softDelete(id);
    }
}

export default new SolicitudAbastecimientoService();
