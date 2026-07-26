import { Router } from 'express';
import { body } from 'express-validator';
import * as leadController from '../controllers/leadController';
import { validate } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';

const router = Router();

// ── Validation Rules ──────────────────────────────────────────────────────────

const createLeadRules = [
  body('name').trim().notEmpty().withMessage('Name is required.'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required.'),
  body('company').trim().notEmpty().withMessage('Company is required.'),
  body('website')
    .optional({ checkFalsy: true })
    .isURL()
    .withMessage('Website must be a valid URL.'),
  body('budget').trim().notEmpty().withMessage('Budget range is required.'),
  body('country').trim().notEmpty().withMessage('Country is required.'),
  body('serviceInterest').trim().notEmpty().withMessage('Service interest is required.'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required.')
    .isLength({ min: 10 })
    .withMessage('Message must be at least 10 characters.'),
];

const updateStatusRules = [
  body('status')
    .isIn(['NEW', 'QUALIFIED', 'CONTACTED', 'PROPOSAL_SENT', 'WON', 'LOST'])
    .withMessage('Invalid status value.'),
];

// ── Routes ────────────────────────────────────────────────────────────────────
//
// POST / stays public — it's the public lead-capture form's submit endpoint
// (frontend SubmitLeadPage, no login). Every other route is internal-dashboard-only.

// Stats must be before /:id to avoid being matched as an id
router.get('/stats', requireAuth, leadController.getDashboardStats);

router.get('/', requireAuth, leadController.getAllLeads);
router.post('/', createLeadRules, validate, leadController.createLead);

router.get('/:id', requireAuth, leadController.getLeadById);
router.patch('/:id/status', requireAuth, updateStatusRules, validate, leadController.updateLeadStatus);
router.delete('/:id', requireAuth, leadController.deleteLead);

export default router;
