import { CreateUserDto } from "../dto/create_user.dto";
import userRepository from "../repositories/user.repository";
import { UserModel, UserCreationAttributes } from "../models/user.models";

class UserService {
    async create(dto: CreateUserDto): Promise<UserModel> {
        const data: UserCreationAttributes = {
            name: dto.name,
            email: dto.email,
            password: dto.password,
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
}

export default new UserService();