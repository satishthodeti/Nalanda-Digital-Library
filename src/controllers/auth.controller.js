import { registerUser, loginUser } from '../services/auth.service.js';

export async function register(req, res, next) {
  try {
    const { email, password, name } = req.body;

    // Basic validation
    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }

    const result = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (e) {
    if (e.code === "23505") { // Example for PostgreSQL unique constraint error
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Custom errors from service
    if (e.isCustomError) {
      return res.status(e.statusCode || 400).json({
        success: false,
        message: e.message,
      });
    }

    // Unexpected errors → send to global handler
    next(e);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const result = await loginUser(req.body);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (e) {
    if (e.message === "Invalid credentials") {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (e.isCustomError) {
      return res.status(e.statusCode || 400).json({
        success: false,
        message: e.message,
      });
    }

    next(e);
  }
}
