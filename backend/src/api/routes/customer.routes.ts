import { Router } from 'express';
import * as CustomerController from '../controllers/customer.controller';
import { requireAuth } from '../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/', CustomerController.createCustomer);
router.get('/', CustomerController.getAllCustomers);
router.get('/:id', CustomerController.getCustomerById);
router.post('/credit', CustomerController.addCreditHistory);
router.get('/:customerId/credit', CustomerController.getCustomerCreditHistory);

export default router;
