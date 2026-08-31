// app/src/repositories/user.repository.ts

import User, { UserModel, UserCreationAttributes, UserAttributes } from "../models/user.models";

/**
 * Repositorio de Usuarios
 * -----------------------
 * Implementa el patrón Repository para encapsular todas las operaciones
 * de persistencia relacionadas con la entidad User.
 *
 * Esta clase es la única responsable de interactuar con Sequelize.
 */

class UserRepository {

    /**
     * Crea un nuevo usuario.
     */
    async create(data: UserCreationAttributes): Promise<UserModel> {
        return await User.create(data as UserAttributes);
    }

    /**
     * Obtiene todos los usuarios.
     */
    async findAll(): Promise<UserModel[]> {
        return await User.findAll();
    }

    /**
     * Obtiene un usuario por su ID.
     */
    async findByid(id: number): Promise<UserModel | null> {
        return await User.findByPk(id);
    }

    /**
     * Obtiene un usuario por su email.
     */
    async findByEmail(email: string): Promise<UserModel | null> {
        return await User.findOne({ where: { email } });
    }

    /**
     * Obtiene un usuario por email incluyendo campos ocultos (password, rol)
     */
    async findByEmailWithSecrets(email: string): Promise<UserModel | null> {
        return await User.unscoped().findOne({
            where: { email },
            attributes: ['id', 'name', 'email', 'password', 'rol'] as any
        });
    }

    /**
     * Actualiza campos del usuario (seguro)
     */
    async update(userId: number, data: Partial<UserAttributes>): Promise<void> {
        await User.update(data as any, { where: { id: userId } });
    }

}

export default new UserRepository();