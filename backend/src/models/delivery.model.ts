import pool from '../config/db';

export interface DeliveryOTP {
    id: string;
    order_id: string;
    otp: string;
    status: string;
    created_at: Date;
}

export const generateOTP = async (orderId: string): Promise<DeliveryOTP> => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const query = `
        INSERT INTO delivery_otps (order_id, otp, status)
        VALUES ($1, $2, 'Pending')
        RETURNING *
    `;
    const res = await pool.query(query, [orderId, otp]);
    return res.rows[0];
};

export const verifyOTP = async (orderId: string, otp: string): Promise<boolean> => {
    const query = `SELECT * FROM delivery_otps WHERE order_id = $1 AND otp = $2 AND status = 'Pending'`;
    const res = await pool.query(query, [orderId, otp]);

    if (res.rows.length > 0) {
        await pool.query(`UPDATE delivery_otps SET status = 'Verified' WHERE id = $1`, [res.rows[0].id]);
        await pool.query(`UPDATE orders SET status = 'Delivered' WHERE id = $1`, [orderId]);
        return true;
    }
    return false;
};

export const getDeliveryStatus = async (orderId: string): Promise<DeliveryOTP | null> => {
    const query = `SELECT * FROM delivery_otps WHERE order_id = $1 ORDER BY created_at DESC LIMIT 1`;
    const res = await pool.query(query, [orderId]);
    return res.rows[0] || null;
};
