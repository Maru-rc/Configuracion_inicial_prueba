/**
 * HTTP handlers for user registration, authentication, and profile retrieval.
 */

import { Request, Response } from "express";
import { CreateUserDto } from "../dto/create_user.dto";
import UserService from "../services/user.service";
import { tokenGenerator } from "../auth/jwt.auth";

export const createUser = async (req: Request, res: Response): Promise<Response> => {
    try {
        const dto: CreateUserDto = req.body;
        const normalizedRole = String(dto.rol || '').trim().toLowerCase();

        if (!dto.name || !dto.name.trim()) {
            return res.status(400).json({ error: 'El nombre es obligatorio' });
        }

        if (!dto.email || !dto.email.includes('@')) {
            return res.status(400).json({ error: 'Email inválido' });
        }

        if (!dto.password) {
            return res.status(400).json({ error: 'La contraseña es obligatoria' });
        }

        if (!normalizedRole || (normalizedRole !== 'admin' && normalizedRole !== 'gestor')) {
            return res.status(400).json({ error: 'El rol debe ser admin o gestor' });
        }

        dto.rol = normalizedRole as any;

        const users = await UserService.findAll();

        if (users.some(u => (u.get as any)('email') === dto.email)) {
            return res.status(400).json({
                error: 'Email ya registrado'
            });
        }

        const user = await UserService.create(dto);
        const responseUser = {
            id: user.getDataValue('id'),
            name: user.getDataValue('name'),
            email: user.getDataValue('email'),
            rol: user.getDataValue('rol'),
        };

        return res.status(201).json(responseUser);
    } catch (err: any) {
        return res.status(500).json({ error: 'Error interno', details: err?.message || err });
    }
};

export const loginUser = async (req: Request, res: Response): Promise<Response> => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
        }

        const user = await UserService.login(email, password);

        if (!user) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        const userRole = String(user.getDataValue('rol') || 'gestor').toLowerCase();

        const token = tokenGenerator({
            sub: String(user.getDataValue('id')),
            email: user.getDataValue('email'),
            role: userRole
        });

        return res.status(200).json({
            message: 'Login exitoso',
            token,
            user: {
                id: user.getDataValue('id'),
                name: user.getDataValue('name'),
                email: user.getDataValue('email'),
                rol: userRole,
            }
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};

export const getMe = async (req: Request, res: Response): Promise<Response> => {
    try {
        const user = (req as any).user;

        if (!user) {
            return res.status(401).json({ message: 'Usuario no autenticado' });
        }

        return res.status(200).json({
            valid: true,
            user: {
                sub: user.sub,
                email: user.email,
                role: user.role,
                iat: user.iat,
                exp: user.exp,
            }
        });
    } catch (error: any) {
        return res.status(500).json({ error: 'Error interno', details: error?.message || error });
    }
};