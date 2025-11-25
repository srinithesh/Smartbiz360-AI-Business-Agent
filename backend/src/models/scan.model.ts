import pool from '../config/db';

export interface ScanRequest {
    id: string;
    ssid: string;
    status: string;
    result: string;
    created_at: Date;
}

export const createScanRequest = async (ssid: string): Promise<ScanRequest> => {
    const query = `
        INSERT INTO scan_requests (ssid, status)
        VALUES ($1, 'Pending')
        RETURNING *
    `;
    const res = await pool.query(query, [ssid]);
    return res.rows[0];
};

export const getScanRequests = async (): Promise<ScanRequest[]> => {
    const res = await pool.query('SELECT * FROM scan_requests ORDER BY created_at DESC');
    return res.rows;
};

export const updateScanResult = async (id: string, result: string): Promise<ScanRequest | null> => {
    const query = `UPDATE scan_requests SET status = 'Completed', result = $1 WHERE id = $2 RETURNING *`;
    const res = await pool.query(query, [result, id]);
    return res.rows[0] || null;
};
