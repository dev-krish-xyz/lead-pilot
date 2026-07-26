import { Request, Response, NextFunction } from 'express';
import * as projectService from '../services/projectService';
import { ProjectQueryParams } from '../types';

// ── POST /api/projects ─────────────────────────────────────────────────────────

export const createProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.createProject(req.body, req.user!.workspaceId);
    res.status(201).json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/projects ──────────────────────────────────────────────────────────

export const getAllProjects = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await projectService.getAllProjects(req.query as ProjectQueryParams, req.user!.workspaceId);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/projects/:id ──────────────────────────────────────────────────────

export const getProjectById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.getProjectById(req.params.id, req.user!.workspaceId);
    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found.' });
      return;
    }
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
};

// ── PATCH /api/projects/:id ────────────────────────────────────────────────────

export const updateProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const project = await projectService.updateProject(req.params.id, req.user!.workspaceId, req.body);
    if (!project) {
      res.status(404).json({ success: false, error: 'Project not found.' });
      return;
    }
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
};

// ── DELETE /api/projects/:id ───────────────────────────────────────────────────

export const deleteProject = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const deleted = await projectService.deleteProject(req.params.id, req.user!.workspaceId);
    if (!deleted) {
      res.status(404).json({ success: false, error: 'Project not found.' });
      return;
    }
    res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
