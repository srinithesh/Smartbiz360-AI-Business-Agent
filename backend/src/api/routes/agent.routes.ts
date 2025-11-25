import { Router } from 'express';
import * as AgentController from '../../controllers/agent.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

// User requested "POST /api/agent/query"
// We will mount this router at '/agent' in index.ts, so this route becomes '/query'
router.post('/query', requireAuth, AgentController.handleAgentQuery);

export default router;
