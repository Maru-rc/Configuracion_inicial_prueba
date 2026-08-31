export interface CreateUserDto {
    name: string;
    email: string;
    password: string;
    rol: string;
    refreshTokenHash: string;
    lastLogoutAt: Date;
}