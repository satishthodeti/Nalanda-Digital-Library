import { verifyJwtToken } from '../utils/jwt.js';
import { ApiError } from './error.js';

export async function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return next(new ApiError(401, 'Authentication token missing'));
  try {
    const payload = await verifyJwtToken(token);
    req.user = { id: payload.sub, role: payload.role };
    return next();
  } catch (e) {
    return next(new ApiError(401, 'Invalid or expired token'));
  }
}

export function authorize(roles = []) {
  const allowed = Array.isArray(roles) ? roles : [roles];
  return (req, res, next) => {
    if (!req.user) return next(new ApiError(401, 'Unauthenticated'));
    if (allowed.length && !allowed.includes(req.user.role)) {
      return next(new ApiError(403, 'Forbidden'));
    }
    return next();
  };
}


