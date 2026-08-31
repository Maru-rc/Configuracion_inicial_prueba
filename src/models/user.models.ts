import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

// Atributos del usuario
export interface UserAttributes {
    id?: number;
    name?: string;
    email: string;
    password: string;
    rol?: string;
}

type UserModel = Model<UserAttributes>;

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
        rol: {
            type: DataTypes.STRING(50),
            allowNull: true,
            defaultValue: 'user',
        },
    },
    {
        tableName: 'users',
        timestamps: true,
        defaultScope: { attributes: { exclude: ['password'] } },
    }
);

export default User;