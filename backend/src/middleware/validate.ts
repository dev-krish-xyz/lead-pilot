import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

// Runs after an express-validator rules array; short-circuits with 400 on failure
// so route handlers can assume req.body is already valid.
export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ success: false, errors: errors.array() });
    return;
  }
  next();
};
