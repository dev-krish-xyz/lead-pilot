import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  statusCode?: number;
}

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error('[LeadPilot Error]', err.message);

  // Prisma unique constraint (duplicate email)
  if (err.message.includes('Unique constraint') || err.message.includes('P2002')) {
    res.status(409).json({
      success: false,
      error: 'A lead with this email already exists.',
    });
    return;
  }

  // Prisma record not found
  if (
    err.message.includes('Record to update not found') ||
    err.message.includes('Record to delete does not exist') ||
    err.message.includes('P2025')
  ) {
    res.status(404).json({ success: false, error: 'Record not found.' });
    return;
  }

  // Prisma foreign key constraint (e.g. deleting a Customer that still has Projects)
  if (err.message.includes('Foreign key constraint') || err.message.includes('P2003')) {
    res.status(409).json({
      success: false,
      error: 'This record is still referenced by other data and cannot be deleted.',
    });
    return;
  }

  const statusCode = err.statusCode ?? 500;
  res.status(statusCode).json({
    success: false,
    error: statusCode === 500 ? 'Internal server error.' : err.message,
  });
};
