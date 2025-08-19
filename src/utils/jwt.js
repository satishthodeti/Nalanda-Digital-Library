import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const secret = env.JWT_SECRET;
const issuer = env.JWT_ISSUER;
const audience = env.JWT_AUDIENCE;

export async function signJwtToken(subject, role) {
  try {
    const payload = { role };
    const token = jwt.sign(payload, secret, {
      subject: String(subject),
      issuer,
      audience,
      expiresIn: '1d',
      algorithm: 'HS256',
    });
    return token;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('signJwtToken error:', error);
    throw error;
  }
}

export async function verifyJwtToken(token) {
  try {
    const payload = jwt.verify(token, secret, {
      issuer,
      audience,
      algorithms: ['HS256'],
    });
    return payload;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('verifyJwtToken error:', error);
    throw new Error(error.message || 'Invalid or expired token');
  }
}
