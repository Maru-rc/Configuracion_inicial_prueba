import { CreateSolicitudAbastecimientoDto, UpdateSolicitudAbastecimientoDto } from '../dto/create_solicitud_abastecimiento.dto';
import solicitudAbastecimientoRepository from '../repositories/solicitud_abastecimiento.repository';
import { SolicitudAbastecimientoModel, SolicitudAbastecimientoCreationAttributes } from '../models/solicitud_abastecimiento.models';

class SolicitudAbastecimientoService {
    async create(dto: CreateSolicitudAbastecimientoDto): Promise<SolicitudAbastecimientoModel> {
        const data: SolicitudAbastecimientoCreationAttributes = {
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

    async update(id: number, dto: UpdateSolicitudAbastecimientoDto): Promise<void> {
        const payload: Partial<UpdateSolicitudAbastecimientoDto> = {};

        if (dto.medicamentoId !== undefined) payload.medicamentoId = Number(dto.medicamentoId);
        if (dto.almacenId !== undefined) payload.almacenId = Number(dto.almacenId);
        if (dto.cantidadSolicitada !== undefined) payload.cantidadSolicitada = Number(dto.cantidadSolicitada);
        if (dto.observacion !== undefined) payload.observacion = dto.observacion?.trim();
        if (dto.estado !== undefined) payload.estado = dto.estado;
        if (dto.estaUsando !== undefined) payload.estaUsando = dto.estaUsando;

        await solicitudAbastecimientoRepository.update(id, payload as any);
    }

    async softDelete(id: number): Promise<void> {
        await solicitudAbastecimientoRepository.softDelete(id);
    }
}

export default new SolicitudAbastecimientoService();
