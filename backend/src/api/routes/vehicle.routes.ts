import { Router } from 'express';
import * as VehicleController from '../../controllers/vehicle.controller';
import { requireAuth } from '../../middleware/auth.middleware';

const router = Router();

router.use(requireAuth);

router.post('/', VehicleController.addVehicle);
router.get('/', VehicleController.getVehicles);
router.put('/:id', VehicleController.updateVehicle);

export default router;
