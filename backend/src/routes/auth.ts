//@ts-nocheck
import express, { Request } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Joi from "joi";
import Parse from "parse/node";
import { authenticateToken } from "../middleware/auth";

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

const router = express.Router();

// Validation schemas
const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().min(2).required(),
  role: Joi.string().valid("user", "advisor", "admin").default("user"),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

// Register endpoint
router.post("/register", async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    const { email, password, name, role } = value;

    // Check if user already exists
    const existingUserQuery = new Parse.Query(Parse.User);
    existingUserQuery.equalTo("email", email);
    const existingUser = await existingUserQuery.first({ useMasterKey: true });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: "El usuario ya existe",
      });
    }

    // Create new user
    const user = new Parse.User();
    user.set("username", email);
    user.set("email", email);
    user.set("password", password);
    user.set("name", name);
    user.set("role", role);
    user.set("isActive", true);
    user.set("emailVerified", false);

    const savedUser = await user.signUp();

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: savedUser.id,
        email: savedUser.get("email"),
        role: savedUser.get("role"),
      },
      process.env.JWT_SECRET || "default-secret",
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    res.status(201).json({
      success: true,
      message: "Usuario registrado exitosamente",
      data: {
        user: {
          id: savedUser.id,
          email: savedUser.get("email"),
          name: savedUser.get("name"),
          role: savedUser.get("role"),
          createdAt: savedUser.get("createdAt"),
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Login endpoint
router.post("/login", async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    const { email, password } = value;

    // Find user by email
    const userQuery = new Parse.Query(Parse.User);
    userQuery.equalTo("email", email);
    const user = await userQuery.first({ useMasterKey: true });

    if (!user) {
      return res.status(401).json({
        success: false,
        error: "Credenciales inválidas",
      });
    }

    // Check if user is active
    if (!user.get("isActive")) {
      return res.status(401).json({
        success: false,
        error: "Cuenta desactivada",
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(
      password,
      user.get("password")
    );
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: "Credenciales inválidas",
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.get("email"),
        role: user.get("role"),
      },
      process.env.JWT_SECRET || "default-secret",
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    // Update last login
    user.set("lastLogin", new Date());
    await user.save(null, { useMasterKey: true });

    res.json({
      success: true,
      message: "Login exitoso",
      data: {
        user: {
          id: user.id,
          email: user.get("email"),
          name: user.get("name"),
          role: user.get("role"),
          lastLogin: user.get("lastLogin"),
          createdAt: user.get("createdAt"),
        },
        token,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Get current user profile
router.get("/profile", authenticateToken, async (req, res, next) => {
  const authReq = req as AuthenticatedRequest;
  try {
    const userQuery = new Parse.Query(Parse.User);
    const user = await userQuery.get(authReq.user.userId, {
      useMasterKey: true,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "Usuario no encontrado",
      });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.get("email"),
        name: user.get("name"),
        role: user.get("role"),
        avatar: user.get("avatar"),
        emailVerified: user.get("emailVerified"),
        lastLogin: user.get("lastLogin"),
        createdAt: user.get("createdAt"),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Update user profile
router.put("/profile", authenticateToken, async (req, res, next) => {
  const authReq = req as AuthenticatedRequest;
  try {
    const updateSchema = Joi.object({
      name: Joi.string().min(2),
      avatar: Joi.string().uri(),
    });

    const { error, value } = updateSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: "Datos inválidos",
        details: error.details[0].message,
      });
    }

    const userQuery = new Parse.Query(Parse.User);
    const user = await userQuery.get(authReq.user.userId, {
      useMasterKey: true,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "Usuario no encontrado",
      });
    }

    // Update allowed fields
    Object.keys(value).forEach((key) => {
      user.set(key, value[key]);
    });

    const updatedUser = await user.save(null, { useMasterKey: true });

    res.json({
      success: true,
      message: "Perfil actualizado exitosamente",
      data: {
        id: updatedUser.id,
        email: updatedUser.get("email"),
        name: updatedUser.get("name"),
        role: updatedUser.get("role"),
        avatar: updatedUser.get("avatar"),
        updatedAt: updatedUser.get("updatedAt"),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Logout endpoint (for token blacklisting in production)
router.post("/logout", authenticateToken, async (req, res) => {
  const authReq = req as AuthenticatedRequest;
  // In a production environment, you would add the token to a blacklist
  // For now, we'll just return success
  res.json({
    success: true,
    message: "Logout exitoso",
  });
});

export default router;
