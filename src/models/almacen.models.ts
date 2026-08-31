/**
 * Sequelize model representing warehouses or storage locations.
 *
 * Warehouses hold medicine inventory batches and are validated by capacity and
 * active/inactive status.
 */

import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

export interface AlmacenAttributes {
    id?: number;
    nombre: string;
    direccion: string;
    capacidad: number;
    estaUsando?: boolean;
}

export type AlmacenModel = Model<AlmacenAttributes>;

export type AlmacenCreationAttributes = Omit<AlmacenAttributes, 'id'>;

const Almacen = sequelize.define<AlmacenModel>('Almacen',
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
        direccion: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        capacidad: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
            },
        },
        estaUsando: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    },
    {
        tableName: 'almacenes',
        timestamps: true,
    }
);

export default Almacen;
