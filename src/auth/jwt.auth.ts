/**
 * Utility functions for JWT creation and validation.
 *
 * These helpers centralize authentication logic and ensure every protected route
 * can verify the identity and role of the authenticated user.
 */

import jwt, { JwtPayload } from "jsonwebtoken";

const secretKey = process.env.JWT_SECRET_KEY

/**
 * Generates a signed JWT for an authenticated user.
 *
 * @param payload - The data to include in the token claims.
 * @returns A JWT string valid for 30 minutes.
 */
export function tokenGenerator(payload: object): string {
    if (!secretKey) {
        throw new Error('JWT_SECRET is not defined in environment variables.');
    }

    return jwt.sign(payload, secretKey, { expiresIn: "30m" });
}

/**
 * Verifies the authenticity and validity of a JWT.
 *
 * @param token - The token received in the Authorization header.
 * @returns The decoded payload if the token is valid, or null if it is expired or malformed.
 */
export function verifyToken(token: string): JwtPayload | null {
    if (!secretKey) {
        throw new Error('JWT_SECRET is not defined in environment variables.');
    }

    try {
        const decoded = jwt.verify(token, secretKey) as JwtPayload;
        return decoded;
    } catch (error) {
        return null
    }

}