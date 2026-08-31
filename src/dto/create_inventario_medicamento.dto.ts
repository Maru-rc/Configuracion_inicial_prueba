/**
 * Data contract used to create or update medication inventory records.
 */

export interface CreateInventarioMedicamentoDto {
    medicamentoId: number;
    almacenId: number;
    cantidad: number;
    stockMinimo?: number;
    estaUsando?: boolean;
}

export interface UpdateInventarioMedicamentoDto {
    medicamentoId?: number;
    almacenId?: number;
    cantidad?: number;
    stockMinimo?: number;
    estaUsando?: boolean;
}
