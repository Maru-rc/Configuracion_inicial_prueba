/**
 * Payload structure embedded in JWT tokens.
 *
 * The subject stores the user identifier, while the role grants access to
 * protected endpoints such as admin-only routes.
 */

export interface jwtPayload {
  sub: string;       // User ID (Subject)
  email: string;     // User Email
  role: 'admin' | 'gestor'; // Admitted roles
  iat: number;       // Hora de emisión (Issued At)
  exp: number;       // Hora de expiración (Expiration Time)
}
