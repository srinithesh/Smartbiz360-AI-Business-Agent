import pool from '../config/db';
import bcrypt from 'bcrypt';

export interface SecurityQuestion {
    id: string;
    user_id: string;
    question: string;
    answer_hash: string;
    created_at: Date;
}

export const addSecurityQuestion = async (userId: string, question: string, answer: string): Promise<SecurityQuestion> => {
    const answerHash = await bcrypt.hash(answer, 10);
    const query = `
        INSERT INTO security_questions (user_id, question, answer_hash)
        VALUES ($1, $2, $3)
        RETURNING *
    `;
    const res = await pool.query(query, [userId, question, answerHash]);
    return res.rows[0];
};

export const verifySecurityAnswer = async (userId: string, questionId: string, answer: string): Promise<boolean> => {
    const query = `SELECT * FROM security_questions WHERE id = $1 AND user_id = $2`;
    const res = await pool.query(query, [questionId, userId]);

    if (res.rows.length > 0) {
        const match = await bcrypt.compare(answer, res.rows[0].answer_hash);
        return match;
    }
    return false;
};

export const getSecurityQuestions = async (userId: string): Promise<SecurityQuestion[]> => {
    const res = await pool.query('SELECT id, question, created_at FROM security_questions WHERE user_id = $1', [userId]);
    return res.rows;
};
