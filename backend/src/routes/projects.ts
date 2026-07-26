import { Router } from 'express';
import { body } from 'express-validator';
import * as projectController from '../controllers/projectController';
import { validate } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

// ── Validation Rules ──────────────────────────────────────────────────────────

const createProjectRules = [
  body('customerId').trim().notEmpty().withMessage('customerId is required.'),
  body('name').trim().notEmpty().withMessage('Name is required.'),
  body('owner').trim().notEmpty().withMessage('Owner is required.'),
  body('status').optional().isIn(['PLANNING', 'IN_PROGRESS', 'REVIEW', 'DELIVERED']).withMessage('Invalid status value.'),
  body('progress').optional().isInt({ min: 0, max: 100 }).withMessage('Progress must be 0-100.'),
  body('due').optional().isISO8601().withMessage('due must be a valid date.'),
];

const updateProjectRules = [
  body('name').optional().trim().notEmpty(),
  body('owner').optional().trim().notEmpty(),
  body('status').optional().isIn(['PLANNING', 'IN_PROGRESS', 'REVIEW', 'DELIVERED']).withMessage('Invalid status value.'),
  body('progress').optional().isInt({ min: 0, max: 100 }).withMessage('Progress must be 0-100.'),
  body('due').optional().isISO8601().withMessage('due must be a valid date.'),
];

// ── Routes ────────────────────────────────────────────────────────────────────

router.get('/', projectController.getAllProjects);
router.post('/', createProjectRules, validate, projectController.createProject);

router.get('/:id', projectController.getProjectById);
router.patch('/:id', updateProjectRules, validate, projectController.updateProject);
router.delete('/:id', projectController.deleteProject);

export default router;
