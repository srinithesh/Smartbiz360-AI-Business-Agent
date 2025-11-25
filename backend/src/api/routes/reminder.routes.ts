import { Router } from 'express';
import * as ReminderController from '../../controllers/reminder.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/', ReminderController.createReminder);
router.get('/', ReminderController.getReminders);
router.patch('/:id/status', ReminderController.updateReminderStatus);

export default router;
