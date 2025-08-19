import { User } from '../models/User.js';
import { ApiError } from '../middlewares/error.js';
import { signJwtToken } from '../utils/jwt.js';

export async function registerUser({ name, email, password, role }) {
  try {
    const existing = await User.findOne({ email }).lean();
    if (existing) throw new ApiError(409, 'Email already in use');
    const user = await User.create({ name, email, password, role });
    const token = await signJwtToken(user._id, user.role);
    return { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
  } catch (error) {
    throw (error)
  }
}

export async function loginUser({ email, password }) {
  try {
    const user = await User.findOne({ email }).select('+password');
    if (!user) throw new ApiError(401, 'Invalid credentials');
    const ok = await user.comparePassword(password);
    if (!ok) throw new ApiError(401, 'Invalid credentials');
    const token = await signJwtToken(user._id, user.role);
    return { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
  } catch (error) {
    throw (error)
  }
}


