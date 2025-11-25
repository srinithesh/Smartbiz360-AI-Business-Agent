import { Request, Response, NextFunction } from 'express';
import * as VehicleModel from '../models/vehicle.model';

export const addVehicle = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const vehicle = await VehicleModel.addVehicle(req.body);
        res.status(201).json(vehicle);
    } catch (error) {
        next(error);
    }
};

export const getVehicles = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const vehicles = await VehicleModel.getVehicles();
        res.status(200).json(vehicles || []);
    } catch (error) {
        next(error);
    }
};

export const updateVehicle = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const vehicle = await VehicleModel.updateVehicle(req.params.id, req.body);
        if (!vehicle) {
            return res.status(404).json({ message: 'Vehicle not found' });
        }
        res.status(200).json(vehicle);
    } catch (error) {
        next(error);
    }
};
