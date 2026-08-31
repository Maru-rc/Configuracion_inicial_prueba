export interface jwtPayload {
  sub: string;       // User ID (Subject)
  email: string;     // User Email
  role: 'admin' | 'gestor'; // Admitted roles
  iat: number;       // Hora de emisión (Issued At)
  exp: number;       // Hora de expiración (Expiration Time)
}
