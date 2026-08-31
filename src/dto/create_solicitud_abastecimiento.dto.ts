export interface CreateSolicitudAbastecimientoDto {
    medicamentoId: number;
    almacenId: number;
    cantidadSolicitada: number;
    observacion?: string;
    estado?: 'pendiente' | 'aprobada' | 'rechazada' | 'entregada';
    estaUsando?: boolean;
}

export interface UpdateSolicitudAbastecimientoDto {
    medicamentoId?: number;
    almacenId?: number;
    cantidadSolicitada?: number;
    observacion?: string;
    estado?: 'pendiente' | 'aprobada' | 'rechazada' | 'entregada';
    estaUsando?: boolean;
}
