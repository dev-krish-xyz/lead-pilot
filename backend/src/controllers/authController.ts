import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/authService';

const REFRESH_COOKIE = 'refreshToken';

function setRefreshCookie(res: Response, token: string): void {
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: authService.REFRESH_TOKEN_TTL_MS,
    path: '/api/auth',
  });
}

// ── POST /api/auth/register ────────────────────────────────────────────────────

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { accessToken, refreshToken, ...session } = await authService.register(req.body);
    setRefreshCookie(res, refreshToken);
    res.status(201).json({ success: true, data: { ...session, accessToken } });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/login ───────────────────────────────────────────────────────

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { accessToken, refreshToken, ...session } = await authService.login(req.body);
    setRefreshCookie(res, refreshToken);
    res.json({ success: true, data: { ...session, accessToken } });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/refresh ─────────────────────────────────────────────────────

export const refresh = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const token = req.cookies?.[REFRESH_COOKIE];
    if (!token) {
      res.status(401).json({ success: false, error: 'No refresh token provided.' });
      return;
    }
    const { accessToken, refreshToken } = await authService.refresh(token);
    setRefreshCookie(res, refreshToken);
    res.json({ success: true, data: { accessToken } });
  } catch (err) {
    next(err);
  }
};

// ── POST /api/auth/logout ──────────────────────────────────────────────────────

export const logout = async (_req: Request, res: Response): Promise<void> => {
  res.clearCookie(REFRESH_COOKIE, { path: '/api/auth' });
  res.json({ success: true, message: 'Logged out.' });
};

// ── GET /api/auth/me ────────────────────────────────────────────────────────────

export const me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const session = await authService.getMe(req.user!.id, req.user!.workspaceId);
    if (!session) {
      res.status(404).json({ success: false, error: 'Account not found.' });
      return;
    }
    res.json({ success: true, data: session });
  } catch (err) {
    next(err);
  }
};
