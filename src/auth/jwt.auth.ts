import jwt, { JwtPayload } from "jsonwebtoken";

const secretKey = process.env.JWT_SECRET_KEY

export function tokenGenerator(payload:object): string {
    if(!secretKey){
        throw new Error('JWT_SECRET is not defined in environment variables.');
    }

    return jwt.sign(payload,secretKey,{expiresIn:"30m"});
}

export function verifyToken (token: string): JwtPayload | null {
    if(!secretKey){
        throw new Error('JWT_SECRET is not defined in environment variables.');
    }
    
    try {
        const decoded = jwt.verify(token,secretKey) as JwtPayload;
        return decoded;
    } catch(error){
        return null
    }
    
}