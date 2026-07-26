import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { MembershipRole } from '@prisma/client';
import { TokenPayload } from '../services/authService';

// Verifies the access-token JWT and attaches { id, workspaceId, role } to req.user.
export const requireAuth = (req: Request, res: Response, next: NextFunction): void => {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined;

  if (!token) {
    res.status(401).json({ success: false, error: 'Missing or invalid Authorization header.' });
    return;
  }

  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) {
    res.status(500).json({ success: false, error: 'Server auth misconfiguration.' });
    return;
  }

  try {
    const decoded = jwt.verify(token, secret) as TokenPayload;
    req.user = { id: decoded.sub, workspaceId: decoded.workspaceId, role: decoded.role };
    next();
  } catch {
    res.status(401).json({ success: false, error: 'Invalid or expired access token.' });
  }
};

// Gate a route to specific workspace roles. Must run after requireAuth.
export const requireRole = (...roles: MembershipRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ success: false, error: 'Authentication required.' });
      return;
    }
    if (!roles.includes(req.user.role)) {
      res.status(403).json({ success: false, error: 'Insufficient permissions.' });
      return;
    }
    next();
  };
};
