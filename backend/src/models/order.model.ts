import pool from '../config/db';

export interface Order {
    id: string;
    employeeId: string; // Mapped from user_id
    customerName: string;
    itemName: string; // Mapped from item
    quantity: number;
    amount: number;
    paymentType: string; // Mapped from payment_type
    deliveryDate: Date; // Mapped from delivery_date
    status: string;
    createdAt: Date; // Mapped from created_at
    updatedAt: Date; // Mapped from updated_at
}

export const createOrder = async (data: any): Promise<Order> => {
    const { employeeId, customerName, itemName, quantity, amount, paymentType, deliveryDate } = data;
    const query = `
        INSERT INTO orders (user_id, customer_name, item, quantity, amount, payment_type, delivery_date)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING 
            id, 
            user_id as "employeeId", 
            customer_name as "customerName", 
            item as "itemName", 
            quantity, 
            amount, 
            payment_type as "paymentType", 
            delivery_date as "deliveryDate", 
            status, 
            created_at as "createdAt", 
            updated_at as "updatedAt"
    `;
    const values = [employeeId, customerName, itemName, quantity, amount, paymentType, deliveryDate];
    const res = await pool.query(query, values);
    return res.rows[0];
};

export const getOrders = async (): Promise<Order[]> => {
    const query = `
        SELECT 
            id, 
            user_id as "employeeId", 
            customer_name as "customerName", 
            item as "itemName", 
            quantity, 
            amount, 
            payment_type as "paymentType", 
            delivery_date as "deliveryDate", 
            status, 
            created_at as "createdAt", 
            updated_at as "updatedAt"
        FROM orders 
        ORDER BY created_at DESC
    `;
    const res = await pool.query(query);
    return res.rows;
};

export const getOrderById = async (id: string): Promise<Order | null> => {
    const query = `SELECT * FROM orders WHERE id = $1`;
    const res = await pool.query(query, [id]);
    return res.rows[0] || null;
};

export const updateOrderStatus = async (id: string, status: string): Promise<Order | null> => {
    const query = `UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *`;
    const res = await pool.query(query, [status, id]);
    return res.rows[0] || null;
};
