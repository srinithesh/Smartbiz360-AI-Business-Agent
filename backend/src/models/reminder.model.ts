import pool from '../config/db';

export interface Reminder {
    id: string;
    type: string;
    title: string;
    due_date: Date;
    status: string;
    created_at: Date;
}

export const createReminder = async (data: any): Promise<Reminder> => {
    const { type, title, dueDate } = data;
    const query = `
        INSERT INTO reminders (type, title, due_date)
        VALUES ($1, $2, $3)
        RETURNING *
    `;
    const res = await pool.query(query, [type, title, dueDate]);
    return res.rows[0];
};

export const getReminders = async (): Promise<Reminder[]> => {
    const res = await pool.query('SELECT * FROM reminders ORDER BY due_date ASC');
    return res.rows;
};

export const updateReminderStatus = async (id: string, status: string): Promise<Reminder | null> => {
    const query = `UPDATE reminders SET status = $1 WHERE id = $2 RETURNING *`;
    const res = await pool.query(query, [status, id]);
    return res.rows[0] || null;
};
