import { Router } from 'express';
import * as TallyController from '../../controllers/tally.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/settings', TallyController.saveTallySettings);
router.get('/settings', TallyController.getTallySettings);
router.post('/sync', TallyController.syncTally);

export default router;
