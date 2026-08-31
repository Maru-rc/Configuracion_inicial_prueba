/**
 * Business logic for user management operations.
 */

import { CreateUserDto } from "../dto/create_user.dto";
import userRepository from "../repositories/user.repository";
import { UserModel, UserCreationAttributes } from "../models/user.models";
import { comparePassword, hashPassword } from "../utils/passwordHash.utils";

class UserService {
    async create(dto: CreateUserDto): Promise<UserModel> {
        const hashedPassword = await hashPassword(dto.password);

        const data: UserCreationAttributes = {
            name: dto.name,
            email: dto.email,
            password: hashedPassword,
            rol: dto.rol,
        };

        return await userRepository.create(data);
    }

    async findAll(): Promise<UserModel[]> {
        return await userRepository.findAll();
    }

    async findById(id: number): Promise<UserModel | null> {
        return await userRepository.findByid(id);
    }

    async login(email: string, password: string): Promise<UserModel | null> {
        const user = await userRepository.findByEmailWithSecrets(email);

        if (!user) {
            return null;
        }

        const savedPassword = user.get('password') as string | null;
        if (!savedPassword) {
            return null;
        }

        const isPasswordValid = await comparePassword(password, savedPassword);
        if (!isPasswordValid) {
            return null;
        }

        return user;
    }
}

export default new UserService();