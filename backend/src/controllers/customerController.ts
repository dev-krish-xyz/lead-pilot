import { Request, Response, NextFunction } from 'express';
import * as customerService from '../services/customerService';
import { CustomerQueryParams } from '../types';

// ── POST /api/customers ────────────────────────────────────────────────────────

export const createCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const customer = await customerService.createCustomer(req.body, req.user!.workspaceId);
    res.status(201).json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/customers ─────────────────────────────────────────────────────────

export const getAllCustomers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await customerService.getAllCustomers(req.query as CustomerQueryParams, req.user!.workspaceId);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/customers/:id ─────────────────────────────────────────────────────

export const getCustomerById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const customer = await customerService.getCustomerById(req.params.id, req.user!.workspaceId);
    if (!customer) {
      res.status(404).json({ success: false, error: 'Customer not found.' });
      return;
    }
    res.json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
};

// ── PATCH /api/customers/:id ───────────────────────────────────────────────────

export const updateCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const customer = await customerService.updateCustomer(req.params.id, req.user!.workspaceId, req.body);
    if (!customer) {
      res.status(404).json({ success: false, error: 'Customer not found.' });
      return;
    }
    res.json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/customers/:id ──────────────────────────────────────────────────

export const deleteCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const deleted = await customerService.deleteCustomer(req.params.id, req.user!.workspaceId);
    if (!deleted) {
      res.status(404).json({ success: false, error: 'Customer not found.' });
      return;
    }
    res.json({ success: true, message: 'Customer deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
