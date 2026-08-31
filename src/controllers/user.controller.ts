import { Request, Response } from "express";
import { CreateUserDto } from "../dto/create_user.dto";
import UserService from "../services/user.service";

export const createUser = async (req: Request, res: Response): Promise<Response> => {
    try {
        const dto: CreateUserDto = req.body;

        if (!dto.name || !dto.name.trim()) {
            return res.status(400).json({ error: 'El nombre es obligatorio' });
        }

        if (!dto.email || !dto.email.includes('@')) {
            return res.status(400).json({ error: 'Email inválido' });
        }

        if (!dto.password) {
            return res.status(400).json({ error: 'La contraseña es obligatoria' });
        }

        if (!dto.rol || (dto.rol !== 'admin' && dto.rol !== 'gestor')) {
            return res.status(400).json({ error: 'El rol debe ser admin o gestor' });
        }

        const users = await UserService.findAll();

        if (users.some(u => (u.get as any)('email') === dto.email)) {
            return res.status(400).json({
                error: 'Email ya registrado'
            });
        }

        const user = await UserService.create(dto);
        return res.status(201).json(user);
    } catch (err: any) {
        return res.status(500).json({ error: 'Error interno', details: err?.message || err });
    }
}