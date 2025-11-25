import pool from '../config/db';

export interface TallySettings {
    id: string;
    server_url: string;
    company_name: string;
    auth_token: string;
    last_sync: Date;
    created_at: Date;
}

export const saveTallySettings = async (data: any): Promise<TallySettings> => {
    const { serverUrl, companyName, authToken } = data;
    // Check if settings exist, update if so, else insert
    const check = await pool.query('SELECT * FROM tally_settings LIMIT 1');

    if (check.rows.length > 0) {
        const query = `
            UPDATE tally_settings 
            SET server_url = $1, company_name = $2, auth_token = $3, updated_at = CURRENT_TIMESTAMP
            WHERE id = $4
            RETURNING *
        `;
        const res = await pool.query(query, [serverUrl, companyName, authToken, check.rows[0].id]);
        return res.rows[0];
    } else {
        const query = `
            INSERT INTO tally_settings (server_url, company_name, auth_token)
            VALUES ($1, $2, $3)
            RETURNING *
        `;
        const res = await pool.query(query, [serverUrl, companyName, authToken]);
        return res.rows[0];
    }
};

export const getTallySettings = async (): Promise<TallySettings | null> => {
    const res = await pool.query('SELECT * FROM tally_settings LIMIT 1');
    return res.rows[0] || null;
};

export const updateLastSync = async (id: string): Promise<TallySettings | null> => {
    const query = `UPDATE tally_settings SET last_sync = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`;
    const res = await pool.query(query, [id]);
    return res.rows[0] || null;
};
