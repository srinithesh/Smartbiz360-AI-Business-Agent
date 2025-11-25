import { Router } from 'express';
import * as SecurityController from '../../controllers/security.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/questions', SecurityController.addSecurityQuestion);
router.get('/questions', SecurityController.getSecurityQuestions);
router.post('/verify', SecurityController.verifySecurityAnswer);
router.post('/generate-questions', SecurityController.generateQuestions);

export default router;
