import { Request, Response, NextFunction } from 'express';
import * as DeliveryModel from '../models/delivery.model';

export const generateOTP = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const otp = await DeliveryModel.generateOTP(req.body.orderId);
        res.status(201).json(otp);
    } catch (error) {
        next(error);
    }
};

export const verifyOTP = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const isValid = await DeliveryModel.verifyOTP(req.body.orderId, req.body.otp);
        if (isValid) {
            res.status(200).json({ message: 'OTP Verified', success: true });
        } else {
            res.status(400).json({ message: 'Invalid OTP', success: false });
        }
    } catch (error) {
        next(error);
    }
};

export const getDeliveryStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const status = await DeliveryModel.getDeliveryStatus(req.params.orderId);
        res.status(200).json(status);
    } catch (error) {
        next(error);
    }
};
