export interface CreateMedicamentoDto {
    nombre: string;
    descripcion?: string;
    presentacion?: string;
    categoria?: string;
    estaUsando?: boolean;
}

export interface UpdateMedicamentoDto {
    nombre?: string;
    descripcion?: string;
    presentacion?: string;
    categoria?: string;
    estaUsando?: boolean;
}
