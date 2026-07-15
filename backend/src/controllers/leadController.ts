import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { LeadStatus } from '@prisma/client';
import * as leadService from '../services/leadService';
import { LeadQueryParams } from '../types';

// ── POST /api/leads ────────────────────────────────────────────────────────────

export const createLead = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const lead = await leadService.createLead(req.body);
    res.status(201).json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/leads ─────────────────────────────────────────────────────────────

export const getAllLeads = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await leadService.getAllLeads(req.query as LeadQueryParams);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/leads/stats ───────────────────────────────────────────────────────

export const getDashboardStats = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await leadService.getDashboardStats();
    res.json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/leads/:id ─────────────────────────────────────────────────────────

export const getLeadById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const lead = await leadService.getLeadById(req.params.id);
    if (!lead) {
      res.status(404).json({ success: false, error: 'Lead not found.' });
      return;
    }
    res.json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
};

// ── PATCH /api/leads/:id/status ────────────────────────────────────────────────

export const updateLeadStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }

    const lead = await leadService.updateLeadStatus(
      req.params.id,
      req.body.status as LeadStatus
    );
    res.json({ success: true, data: lead });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/leads/:id ──────────────────────────────────────────────────────

export const deleteLead = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    await leadService.deleteLead(req.params.id);
    res.json({ success: true, message: 'Lead deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
