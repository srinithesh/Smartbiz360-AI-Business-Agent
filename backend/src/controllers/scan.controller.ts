import { Request, Response, NextFunction } from 'express';
import * as ScanModel from '../models/scan.model';

export const createScanRequest = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const scan = await ScanModel.createScanRequest(req.body.ssid);
        // Simulate scan process
        setTimeout(async () => {
            await ScanModel.updateScanResult(scan.id, 'Scan Completed. No threats found.');
        }, 5000);
        res.status(201).json(scan);
    } catch (error) {
        next(error);
    }
};

export const getScanRequests = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const scans = await ScanModel.getScanRequests();
        res.status(200).json(scans);
    } catch (error) {
        next(error);
    }
};
