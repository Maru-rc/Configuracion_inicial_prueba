/**
 * Password hashing and verification helpers.
 *
 * All user credentials are stored using bcrypt hashing so plain-text passwords
 * are never persisted to the database.
 */

import bcrypt from 'bcrypt';

export const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, 12);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};