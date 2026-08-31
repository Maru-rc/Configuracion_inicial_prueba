/**
 * Sequelize model representing healthcare clinics.
 *
 * Clinics are the main demand source for medicine replenishment requests and
 * are tracked with a soft-delete flag (`estaUsando`).
 */

import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

export interface ClinicAttributes {
    id?: number;
    nit: string;
    name: string;
    responsiblePerson: string;
    city: string;
    address: string;
    estaUsando?: boolean;
}

export type ClinicModel = Model<ClinicAttributes>;

export type ClinicCreationAttributes = Omit<ClinicAttributes, 'id'>;

const Clinic = sequelize.define<ClinicModel>('Clinic',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        nit: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true,
        },
        name: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        responsiblePerson: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        city: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        address: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        estaUsando: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    },
    {
        tableName: 'clinicas',
        timestamps: true,
    }
);

export default Clinic;
