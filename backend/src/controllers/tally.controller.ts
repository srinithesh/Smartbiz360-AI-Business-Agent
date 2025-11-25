import { Request, Response, NextFunction } from 'express';
import * as TallyModel from '../models/tally.model';

export const saveTallySettings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const settings = await TallyModel.saveTallySettings(req.body);
        res.status(201).json(settings);
    } catch (error) {
        next(error);
    }
};

export const getTallySettings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const settings = await TallyModel.getTallySettings();
        res.status(200).json(settings);
    } catch (error) {
        next(error);
    }
};

export const syncTally = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const settings = await TallyModel.getTallySettings();
        if (!settings) {
            return res.status(400).json({ message: 'Tally settings not found' });
        }
        // Simulate sync
        await TallyModel.updateLastSync(settings.id);
        res.status(200).json({ message: 'Sync started successfully' });
    } catch (error) {
        next(error);
    }
};
