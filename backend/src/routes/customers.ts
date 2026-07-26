import { Router } from 'express';
import { body } from 'express-validator';
import * as customerController from '../controllers/customerController';
import { validate } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';

const router = Router();
router.use(requireAuth);

// ── Validation Rules ──────────────────────────────────────────────────────────

const createCustomerRules = [
  body('company').trim().notEmpty().withMessage('Company is required.'),
  body('contact').trim().notEmpty().withMessage('Contact name is required.'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required.'),
  body('plan').trim().notEmpty().withMessage('Plan is required.'),
  body('mrr').isInt({ min: 0 }).withMessage('MRR must be a non-negative integer.'),
  body('health').optional().isIn(['HEALTHY', 'AT_RISK', 'CHURNING']).withMessage('Invalid health value.'),
  body('since').optional().isISO8601().withMessage('since must be a valid date.'),
];

const updateCustomerRules = [
  body('company').optional().trim().notEmpty(),
  body('contact').optional().trim().notEmpty(),
  body('email').optional().isEmail().normalizeEmail(),
  body('plan').optional().trim().notEmpty(),
  body('mrr').optional().isInt({ min: 0 }),
  body('health').optional().isIn(['HEALTHY', 'AT_RISK', 'CHURNING']),
  body('since').optional().isISO8601(),
];

// ── Routes ────────────────────────────────────────────────────────────────────

router.get('/', customerController.getAllCustomers);
router.post('/', createCustomerRules, validate, customerController.createCustomer);

router.get('/:id', customerController.getCustomerById);
router.patch('/:id', updateCustomerRules, validate, customerController.updateCustomer);
router.delete('/:id', customerController.deleteCustomer);

export default router;
