import { Request, Response, NextFunction } from 'express';
import * as RentalModel from '../models/rental.model';

export const addTenant = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const tenant = await RentalModel.addTenant(req.body);
        res.status(201).json(tenant);
    } catch (error) {
        next(error);
    }
};

export const getTenants = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const tenants = await RentalModel.getTenants();
        res.status(200).json(tenants || []);
    } catch (error) {
        next(error);
    }
};

export const updateTenantPayment = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const tenant = await RentalModel.updateTenantPayment(req.params.id, req.body);
        if (!tenant) {
            return res.status(404).json({ message: 'Tenant not found' });
        }
        res.status(200).json(tenant);
    } catch (error) {
        next(error);
    }
};

export const getRentalIncome = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const income = await RentalModel.getRentalIncome();
        res.status(200).json(income);
    } catch (error) {
        next(error);
    }
};

export const getRentalReminders = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const unpaidTenants = await RentalModel.getUnpaidTenants();
        const today = new Date();
        const dayOfMonth = today.getDate();

        // Filter: Only show if day > 10 (as per requirement "Every month at day 10")
        // Or just return all unpaid and let frontend decide, but user said "Trigger a reminder payload... if rentPaidForCurrentMonth == false"
        // The requirement says "Every month at day 10 -> check...". 
        // If we are strictly following "endpoint returns unpaid list", we just return the list.
        // But we can add a flag or message.

        const reminders = unpaidTenants.map(t => ({
            message: `Tenant ${t.tenantName} in House ${t.rentedHouseNumber} has not paid rent yet.`,
            tenant: t,
            isOverdue: dayOfMonth >= 10
        }));

        res.status(200).json(reminders);
    } catch (error) {
        next(error);
    }
};
