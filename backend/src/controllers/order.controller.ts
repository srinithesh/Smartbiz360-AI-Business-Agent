import { Request, Response, NextFunction } from 'express';
import * as OrderModel from '../models/order.model';

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log('Creating order with body:', req.body);
        // Map req.user.id to employeeId as per requirement
        const employeeId = (req as any).user.id;

        // Validate required fields (basic validation)
        const { customerName, itemName, quantity, amount } = req.body;
        if (!customerName || !itemName || !quantity || !amount) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        const order = await OrderModel.createOrder({
            ...req.body,
            employeeId
        });

        res.status(201).json({ success: true, order });
    } catch (error) {
        console.error('Failed to create order:', error);
        res.status(500).json({ success: false, message: 'Failed to add order, please try again later' });
    }
};

export const getOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orders = await OrderModel.getOrders();
        res.status(200).json(orders);
    } catch (error) {
        next(error);
    }
};

export const getOrderById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const order = await OrderModel.getOrderById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.status(200).json(order);
    } catch (error) {
        next(error);
    }
};

export const updateOrderStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const order = await OrderModel.updateOrderStatus(req.params.id, req.body.status);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.status(200).json(order);
    } catch (error) {
        next(error);
    }
};
