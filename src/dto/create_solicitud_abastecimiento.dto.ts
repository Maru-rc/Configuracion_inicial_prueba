/**
 * Data contract used to create or update a supply request.
 */

export interface CreateSolicitudAbastecimientoDto {
    clinicaId: number;
    medicamentoId: number;
    almacenId: number;
    cantidadSolicitada: number;
    observacion?: string;
    estado?: 'pendiente' | 'aprobada' | 'rechazada' | 'entregada';
    estaUsando?: boolean;
}

export interface UpdateSolicitudAbastecimientoDto {
    clinicaId?: number;
    medicamentoId?: number;
    almacenId?: number;
    cantidadSolicitada?: number;
    observacion?: string;
    estado?: 'pendiente' | 'aprobada' | 'rechazada' | 'entregada';
    estaUsando?: boolean;
}
