import { Router } from 'express';
import * as ScanController from '../../controllers/scan.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/', ScanController.createScanRequest);
router.get('/', ScanController.getScanRequests);

export default router;
