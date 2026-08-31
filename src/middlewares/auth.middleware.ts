/**
 * Authentication and authorization middleware for protected endpoints.
 *
 * `authMiddleware` validates bearer tokens and binds the decoded payload to the
 * request object. `adminMiddleware` restricts access to administrator-only
 * operations.
 */

import { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../auth/jwt.auth';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token faltante o inválido' });
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Token faltante o inválido' });
    }

    const decoded = verifyToken(token);

    if (!decoded) {
        return res.status(401).json({ message: 'Token inválido o expirado' });
    }

    (req as any).user = decoded;
    next();
};

/**
 * Ensures that only administrator users can access sensitive management routes.
 *
 * @param req - The Express request carrying the decoded JWT payload.
 * @param res - The HTTP response object.
 * @param next - Express next handler.
 */
export const adminMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    if (!user || user.role !== 'admin') {
        return res.status(403).json({ message: 'Acceso denegado. Solo los administradores pueden gestionar clínicas.' });
    }

    next();
};
