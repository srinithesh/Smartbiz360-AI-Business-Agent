import { Router } from 'express';
import * as DeliveryController from '../../controllers/delivery.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/otp', DeliveryController.generateOTP);
router.post('/verify', DeliveryController.verifyOTP);
router.get('/:orderId/status', DeliveryController.getDeliveryStatus);

export default router;
