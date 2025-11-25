import pool from '../config/db';

export interface Customer {
    id: string;
    name: string;
    phone: string;
    email: string;
    address: string;
    created_at: Date;
    updated_at: Date;
}

export const createCustomer = async (data: any): Promise<Customer> => {
    const { name, phone, email, address } = data;
    const query = `
        INSERT INTO customers (name, phone, email, address)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `;
    const values = [name, phone, email, address];
    const res = await pool.query(query, values);
    return res.rows[0];
};

export const getAllCustomers = async (): Promise<Customer[]> => {
    const res = await pool.query('SELECT * FROM customers ORDER BY created_at DESC');
    return res.rows;
};

export const getCustomerById = async (id: string): Promise<Customer | null> => {
    const query = `SELECT * FROM customers WHERE id = $1`;
    const res = await pool.query(query, [id]);
    return res.rows[0] || null;
};

// Credit History Methods

export interface CreditHistory {
    id: string;
    customer_id: string;
    amount: number;
    type: 'Credit' | 'Payment';
    description: string;
    due_date: Date;
    is_paid: boolean;
    created_at: Date;
}

export const addCreditHistory = async (data: any): Promise<CreditHistory> => {
    const { customerId, amount, type, description, dueDate, isPaid } = data;
    const query = `
        INSERT INTO credit_history (customer_id, amount, type, description, due_date, is_paid)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `;
    const values = [customerId, amount, type, description, dueDate, isPaid || false];
    const res = await pool.query(query, values);
    return res.rows[0];
};

export const getCustomerCreditHistory = async (customerId: string): Promise<CreditHistory[]> => {
    const query = `SELECT * FROM credit_history WHERE customer_id = $1 ORDER BY created_at DESC`;
    const res = await pool.query(query, [customerId]);
    return res.rows;
};
