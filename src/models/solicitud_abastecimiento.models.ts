/**
 * Sequelize model for medicine replenishment requests.
 *
 * A supply request belongs to a clinic, a medicine, and a warehouse. It moves
 * through states such as pending, approved, rejected, and delivered.
 */

import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';
import Almacen from './almacen.models';
import Medicamento from './medicamento.models';
import Clinic from './clinic.models';

export interface SolicitudAbastecimientoAttributes {
    id?: number;
    clinicaId: number;
    medicamentoId: number;
    almacenId: number;
    cantidadSolicitada: number;
    observacion?: string;
    estado?: 'pendiente' | 'aprobada' | 'rechazada' | 'entregada';
    estaUsando?: boolean;
}

export type SolicitudAbastecimientoModel = Model<SolicitudAbastecimientoAttributes>;

export type SolicitudAbastecimientoCreationAttributes = Omit<SolicitudAbastecimientoAttributes, 'id'>;

const SolicitudAbastecimiento = sequelize.define<SolicitudAbastecimientoModel>('SolicitudAbastecimiento',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        clinicaId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Clinic,
                key: 'id',
            },
        },
        medicamentoId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Medicamento,
                key: 'id',
            },
        },
        almacenId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Almacen,
                key: 'id',
            },
        },
        cantidadSolicitada: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 1,
            },
        },
        observacion: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        estado: {
            type: DataTypes.ENUM('pendiente', 'aprobada', 'rechazada', 'entregada'),
            allowNull: false,
            defaultValue: 'pendiente',
        },
        estaUsando: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    },
    {
        tableName: 'solicitudes_abastecimiento',
        timestamps: true,
    }
);

Clinic.hasMany(SolicitudAbastecimiento, { foreignKey: 'clinicaId', as: 'solicitudesAbastecimiento' });
SolicitudAbastecimiento.belongsTo(Clinic, { foreignKey: 'clinicaId', as: 'clinica' });

Medicamento.hasMany(SolicitudAbastecimiento, { foreignKey: 'medicamentoId', as: 'solicitudesAbastecimiento' });
SolicitudAbastecimiento.belongsTo(Medicamento, { foreignKey: 'medicamentoId', as: 'medicamento' });

Almacen.hasMany(SolicitudAbastecimiento, { foreignKey: 'almacenId', as: 'solicitudesAbastecimiento' });
SolicitudAbastecimiento.belongsTo(Almacen, { foreignKey: 'almacenId', as: 'almacen' });

export default SolicitudAbastecimiento;
