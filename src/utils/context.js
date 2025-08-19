import { verifyJwtToken } from './jwt.js';
import { User } from '../models/User.js';

export async function buildContext({ req }) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    let authUser = null;

    if (token) {
      try {
        // Validate and decode JWT
        const payload = await verifyJwtToken(token);

        if (!payload?.sub) {
          throw new Error('Invalid token payload');
        }

        // Fetch user from DB
        authUser = await User.findById(payload.sub).lean();

        if (!authUser) {
          throw new Error('User not found');
        }
      } catch (err) {
        console.warn(`JWT verification or user fetch failed: ${err.message}`);
        // Don’t throw here, just proceed with authUser = null
        authUser = null;
      }
    }

    return { user: authUser, req };

  } catch (error) {
    console.error('Error building context:', error.message, error.stack);
    return { user: null, req, error };
  }
}
