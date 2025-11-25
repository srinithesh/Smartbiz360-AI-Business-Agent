import { Router } from 'express';
import * as ChatController from '../../controllers/chat.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/', ChatController.handleChat);

export default router;
