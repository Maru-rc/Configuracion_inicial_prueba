/**
 * Sequelize model representing medicine catalog entries.
 *
 * This entity stores the base information for each medication before it is used
 * in inventory and replenishment workflows.
 */

import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

export interface MedicamentoAttributes {
    id?: number;
    nombre: string;
    descripcion?: string;
    presentacion?: string;
    categoria?: string;
    estaUsando?: boolean;
}

export type MedicamentoModel = Model<MedicamentoAttributes>;

export type MedicamentoCreationAttributes = Omit<MedicamentoAttributes, 'id'>;

const Medicamento = sequelize.define<MedicamentoModel>('Medicamento',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        nombre: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        descripcion: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        presentacion: {
            type: DataTypes.STRING(100),
            allowNull: true,
        },
        categoria: {
            type: DataTypes.STRING(100),
            allowNull: true,
        },
        estaUsando: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    },
    {
        tableName: 'medicamentos',
        timestamps: true,
    }
);

export default Medicamento;
