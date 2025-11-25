import { Request, Response, NextFunction } from 'express';
import * as CustomerModel from '../models/customer.model';

export const createCustomer = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const customer = await CustomerModel.createCustomer(req.body);
        res.status(201).json(customer);
    } catch (error) {
        next(error);
    }
};

export const getAllCustomers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const customers = await CustomerModel.getAllCustomers();
        res.status(200).json(customers);
    } catch (error) {
        next(error);
    }
};

export const getCustomerById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const customer = await CustomerModel.getCustomerById(req.params.id);
        if (!customer) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.status(200).json(customer);
    } catch (error) {
        next(error);
    }
};

export const addCreditHistory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const creditHistory = await CustomerModel.addCreditHistory(req.body);
        res.status(201).json(creditHistory);
    } catch (error) {
        next(error);
    }
};

export const getCustomerCreditHistory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const history = await CustomerModel.getCustomerCreditHistory(req.params.customerId);
        res.status(200).json(history);
    } catch (error) {
        next(error);
    }
};
