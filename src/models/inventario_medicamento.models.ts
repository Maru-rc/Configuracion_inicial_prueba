/**
 * Sequelize model for quantity tracking of medications across warehouses.
 *
 * Each record links one medicine to one warehouse and stores the available stock
 * along with the minimum threshold for replenishment alerts.
 */

import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';
import Almacen from './almacen.models';
import Medicamento from './medicamento.models';

export interface InventarioMedicamentoAttributes {
    id?: number;
    medicamentoId: number;
    almacenId: number;
    cantidad: number;
    stockMinimo?: number;
    estaUsando?: boolean;
}

export type InventarioMedicamentoModel = Model<InventarioMedicamentoAttributes>;

export type InventarioMedicamentoCreationAttributes = Omit<InventarioMedicamentoAttributes, 'id'>;

const InventarioMedicamento = sequelize.define<InventarioMedicamentoModel>('InventarioMedicamento',
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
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
        cantidad: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
            validate: {
                min: 0,
            },
        },
        stockMinimo: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
            validate: {
                min: 0,
            },
        },
        estaUsando: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    },
    {
        tableName: 'inventario_medicamentos',
        timestamps: true,
        indexes: [
            {
                unique: true,
                fields: ['medicamentoId', 'almacenId'],
            },
        ],
    }
);

Medicamento.hasMany(InventarioMedicamento, { foreignKey: 'medicamentoId', as: 'inventarios' });
InventarioMedicamento.belongsTo(Medicamento, { foreignKey: 'medicamentoId', as: 'medicamento' });

Almacen.hasMany(InventarioMedicamento, { foreignKey: 'almacenId', as: 'inventarioMedicamentos' });
InventarioMedicamento.belongsTo(Almacen, { foreignKey: 'almacenId', as: 'almacen' });

export default InventarioMedicamento;
