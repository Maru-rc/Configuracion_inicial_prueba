/**
 * Data contract used to create a warehouse entry.
 */

export interface CreateAlmacenDto {
    nombre: string;
    direccion: string;
    capacidad: number;
    estaUsando?: boolean;
}

/**
 * Data contract used to update a warehouse entry.
 */

export interface UpdateAlmacenDto {
    nombre?: string;
    direccion?: string;
    capacidad?: number;
    estaUsando?: boolean;
}
