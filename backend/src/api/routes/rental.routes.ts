import { Router } from 'express';
import * as RentalController from '../../controllers/rental.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.get('/tenants', RentalController.getTenants);
router.post('/tenants', RentalController.addTenant);
router.patch('/tenant/:id/payment', RentalController.updateTenantPayment);
router.get('/income', RentalController.getRentalIncome);
router.get('/reminders', RentalController.getRentalReminders);

export default router;
