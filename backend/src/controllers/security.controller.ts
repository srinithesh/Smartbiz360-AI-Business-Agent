import { Request, Response, NextFunction } from 'express';
import * as SecurityModel from '../models/security.model';
import * as GeminiService from '../services/gemini.service';

export const addSecurityQuestion = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { question, answer } = req.body;
        // Assuming req.user.id is available from auth middleware
        const userId = (req as any).user.id;
        const result = await SecurityModel.addSecurityQuestion(userId, question, answer);
        res.status(201).json(result);
    } catch (error) {
        next(error);
    }
};

export const verifySecurityAnswer = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { questionId, answer } = req.body;
        const userId = (req as any).user.id;
        const isValid = await SecurityModel.verifySecurityAnswer(userId, questionId, answer);
        if (isValid) {
            res.status(200).json({ message: 'Answer Verified', success: true });
        } else {
            res.status(400).json({ message: 'Incorrect Answer', success: false });
        }
    } catch (error) {
        next(error);
    }
};

export const getSecurityQuestions = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user.id;
        const questions = await SecurityModel.getSecurityQuestions(userId);
        res.status(200).json(questions);
    } catch (error) {
        next(error);
    }
};

export const generateQuestions = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { topic } = req.body;
        const questions = await GeminiService.generateBehavioralQuestions(topic);
        res.status(200).json(questions);
    } catch (error) {
        next(error);
    }
};
