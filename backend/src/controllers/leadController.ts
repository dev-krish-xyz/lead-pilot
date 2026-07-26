import { Request, Response, NextFunction } from 'express';
import { LeadStatus } from '@prisma/client';
import * as leadService from '../services/leadService';
import { LeadQueryParams } from '../types';

// ── POST /api/leads (public — no auth) ────────────────────────────────────────

export const createLead = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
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
    const result = await leadService.getAllLeads(req.query as LeadQueryParams, req.user!.workspaceId);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/leads/stats ───────────────────────────────────────────────────────

export const getDashboardStats = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await leadService.getDashboardStats(req.user!.workspaceId);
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
    const lead = await leadService.getLeadById(req.params.id, req.user!.workspaceId);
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
    const lead = await leadService.updateLeadStatus(
      req.params.id,
      req.user!.workspaceId,
      req.body.status as LeadStatus
    );
    if (!lead) {
      res.status(404).json({ success: false, error: 'Lead not found.' });
      return;
    }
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
    const deleted = await leadService.deleteLead(req.params.id, req.user!.workspaceId);
    if (!deleted) {
      res.status(404).json({ success: false, error: 'Lead not found.' });
      return;
    }
    res.json({ success: true, message: 'Lead deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
