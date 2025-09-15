import { Request, Response, NextFunction } from "express";
import { RateLimiterMemory } from "rate-limiter-flexible";

// Configure rate limiter
const rateLimiter = new RateLimiterMemory({
  points: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "100"), // Number of requests
  duration: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "900") / 1000, // Per 15 minutes (900 seconds)
});

export const rateLimiterMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await rateLimiter.consume(req.ip || "unknown");
    next();
  } catch (rejRes: any) {
    const secs = Math.round(rejRes.msBeforeNext / 1000) || 1;
    res.set("Retry-After", String(secs));
    res.status(429).json({
      success: false,
      error: "Demasiadas solicitudes",
      message: `Límite de solicitudes excedido. Intenta de nuevo en ${secs} segundos.`,
    });
  }
};

export { rateLimiterMiddleware as rateLimiter };
