import pool from '../config/db';

export interface Vehicle {
    id: string;
    number: string;
    insurance_expiry: Date;
    puc_expiry: Date;
    fitness_expiry: Date;
    road_tax_expiry: Date;
    created_at: Date;
}

export const addVehicle = async (data: any): Promise<Vehicle> => {
    const { number, insuranceExpiry, pucExpiry, fitnessExpiry, roadTaxExpiry } = data;
    const query = `
        INSERT INTO vehicles (number, insurance_expiry, puc_expiry, fitness_expiry, road_tax_expiry)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `;
    const res = await pool.query(query, [number, insuranceExpiry, pucExpiry, fitnessExpiry, roadTaxExpiry]);
    return res.rows[0];
};

export const getVehicles = async (): Promise<Vehicle[]> => {
    const res = await pool.query('SELECT * FROM vehicles ORDER BY created_at DESC');
    return res.rows;
};

export const updateVehicle = async (id: string, data: any): Promise<Vehicle | null> => {
    const { insuranceExpiry, pucExpiry, fitnessExpiry, roadTaxExpiry } = data;
    const query = `
        UPDATE vehicles 
        SET insurance_expiry = $1, puc_expiry = $2, fitness_expiry = $3, road_tax_expiry = $4
        WHERE id = $5
        RETURNING *
    `;
    const res = await pool.query(query, [insuranceExpiry, pucExpiry, fitnessExpiry, roadTaxExpiry, id]);
    return res.rows[0] || null;
};
