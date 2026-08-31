export interface CreateAlmacenDto {
    nombre: string;
    direccion: string;
    capacidad: number;
    estaUsando?: boolean;
}

export interface UpdateAlmacenDto {
    nombre?: string;
    direccion?: string;
    capacidad?: number;
    estaUsando?: boolean;
}
