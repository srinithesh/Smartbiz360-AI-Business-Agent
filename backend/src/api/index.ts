import { Router } from 'express';
import authRoutes from './routes/auth.routes';
import orderRoutes from './routes/order.routes';
import customerRoutes from './routes/customer.routes';
import rentalRoutes from './routes/rental.routes';
import deliveryRoutes from './routes/delivery.routes';
import reminderRoutes from './routes/reminder.routes';
import vehicleRoutes from './routes/vehicle.routes';
import securityRoutes from './routes/security.routes';
import scanRoutes from './routes/scan.routes';
import tallyRoutes from './routes/tally.routes';

import chatRoutes from './routes/chat.routes';
import agentRoutes from './routes/agent.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/orders', orderRoutes);
router.use('/customers', customerRoutes);
router.use('/rentals', rentalRoutes);
router.use('/delivery', deliveryRoutes);
router.use('/reminders', reminderRoutes);
router.use('/compliance', reminderRoutes); // Alias for clarity
router.use('/vehicles', vehicleRoutes);
router.use('/security', securityRoutes);
router.use('/scan', scanRoutes);
router.use('/tally', tallyRoutes);
router.use('/chat', chatRoutes);
router.use('/agent', agentRoutes);

export default router;