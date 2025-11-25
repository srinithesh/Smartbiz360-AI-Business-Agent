import { Request, Response, NextFunction } from 'express';
import * as ReminderModel from '../models/reminder.model';

export const createReminder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const reminder = await ReminderModel.createReminder(req.body);
        res.status(201).json(reminder);
    } catch (error) {
        next(error);
    }
};

export const getReminders = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const reminders = await ReminderModel.getReminders();
        res.status(200).json(reminders || []);
    } catch (error) {
        next(error);
    }
};

export const updateReminderStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const reminder = await ReminderModel.updateReminderStatus(req.params.id, req.body.status);
        if (!reminder) {
            return res.status(404).json({ message: 'Reminder not found' });
        }
        res.status(200).json(reminder);
    } catch (error) {
        next(error);
    }
};

// Alias for compliance
export const addComplianceReminder = createReminder;
