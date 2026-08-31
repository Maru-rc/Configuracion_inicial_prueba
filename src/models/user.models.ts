import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

// Atributos del usuario
export interface UserAttributes {
    id?: number;
    name?: string;
    email: string;
    password: string;
    rol?: string;
    // Refresh token hashed (no guardar token en claro)
    refreshTokenHash?: string;
    // Marca de último logout para invalidar tokens si procede
    lastLogoutAt?: Date;
}

export type UserModel = Model<UserAttributes>;

export type UserCreationAttributes = Omit<UserAttributes, 'id'>;

const User = sequelize.define<UserModel>('User',
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: true,
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
            validate: { isEmail: true },
        },

        password: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        refreshTokenHash: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        lastLogoutAt: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        rol: {
            type: DataTypes.STRING(20),
            allowNull: false,
            defaultValue: 'gestor',
            validate: {
                isIn: {
                    args: [['admin', 'gestor']],
                    msg: 'El rol debe ser admin o gestor',
                },
            },
        },
    },
    {
        tableName: 'users',
        timestamps: true,
    }
);

export default User;