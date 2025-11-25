import { Request, Response, NextFunction } from 'express';
import * as GeminiService from '../services/gemini.service';
import * as RentalModel from '../models/rental.model';
import * as OrderModel from '../models/order.model';

export const handleChat = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ reply: "Please say something!" });
        }

        let contextData = "No specific database data retrieved.";
        const lowerMsg = message.toLowerCase();

        // Simple keyword detection to fetch relevant context
        // In a real agent, this would be a "Tool Call"
        if (lowerMsg.includes('rent') || lowerMsg.includes('tenant') || lowerMsg.includes('paid')) {
            const tenants = await RentalModel.getTenants();
            const unpaid = tenants.filter(t => !t.rentPaidForCurrentMonth);
            contextData = `
            ALL TENANTS: ${JSON.stringify(tenants.map(t => ({ name: t.tenantName, house: t.rentedHouseNumber, rent: t.monthlyRentAmount, paid: t.rentPaidForCurrentMonth })))}
            
            UNPAID TENANTS: ${JSON.stringify(unpaid.map(t => t.tenantName))}
            `;
        } else if (lowerMsg.includes('order') || lowerMsg.includes('sale') || lowerMsg.includes('customer')) {
            const orders = await OrderModel.getOrders();
            // Limit to last 10 orders to save tokens
            const recentOrders = orders.slice(0, 10);
            contextData = `
            RECENT ORDERS: ${JSON.stringify(recentOrders.map(o => ({ customer: o.customerName, item: o.itemName, amount: o.amount, date: o.createdAt })))}
            `;
        }

        const reply = await GeminiService.chatWithContext(message, contextData);
        res.status(200).json({ reply });

    } catch (error) {
        next(error);
    }
};
