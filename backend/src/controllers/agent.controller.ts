import { Request, Response, NextFunction } from 'express';
import * as GeminiService from '../services/gemini.service';
import * as RentalModel from '../models/rental.model';
import * as OrderModel from '../models/order.model';

export const handleAgentQuery = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ reply: "Please provide a message." });
        }

        console.log(`[Agent] Received message: ${message}`);

        // Context gathering
        let contextData = "No specific database data retrieved.";
        const lowerMsg = message.toLowerCase();

        if (lowerMsg.includes('rent') || lowerMsg.includes('tenant') || lowerMsg.includes('paid')) {
            try {
                const tenants = await RentalModel.getTenants();
                const unpaid = tenants.filter(t => !t.rentPaidForCurrentMonth);
                contextData = `
                ALL TENANTS: ${JSON.stringify(tenants.map(t => ({ name: t.tenantName, house: t.rentedHouseNumber, rent: t.monthlyRentAmount, paid: t.rentPaidForCurrentMonth })))}
                UNPAID TENANTS: ${JSON.stringify(unpaid.map(t => t.tenantName))}
                `;
            } catch (dbError) {
                console.error("[Agent] Failed to fetch rental context:", dbError);
            }
        } else if (lowerMsg.includes('order') || lowerMsg.includes('sale') || lowerMsg.includes('customer')) {
            try {
                const orders = await OrderModel.getOrders();
                const recentOrders = orders.slice(0, 10);
                contextData = `
                RECENT ORDERS: ${JSON.stringify(recentOrders.map(o => ({ customer: o.customerName, item: o.itemName, amount: o.amount, date: o.createdAt })))}
                `;
            } catch (dbError) {
                console.error("[Agent] Failed to fetch order context:", dbError);
            }
        }

        // Direct Gemini REST API Call
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is not set");
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

        const prompt = `
        You are SmartBiz AI, an intelligent business assistant.
        CONTEXT DATA: ${contextData}
        USER QUESTION: "${message}"
        Answer strictly based on context. Be concise.
        `;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Gemini API Error: ${response.status} ${response.statusText} - ${errorText}`);
        }

        const data = await response.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't generate a response.";

        res.status(200).json({ reply });

    } catch (error) {
        console.error("[Agent] Error processing query:", error);
        res.status(500).json({ reply: "AI Agent backend error" });
    }
};
