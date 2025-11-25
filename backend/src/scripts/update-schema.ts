import pool from '../config/db';

const updateSchema = async () => {
    try {
        console.log('Updating database schema for Rental Manager...');

        // Check if tenants table exists and alter it, or drop and recreate if simpler (since we are dev)
        // To be safe and follow "Update" instruction, we will ALTER.

        // Add new columns if they don't exist
        await pool.query(`
            ALTER TABLE tenants 
            ADD COLUMN IF NOT EXISTS rented_house_number VARCHAR(50),
            ADD COLUMN IF NOT EXISTS monthly_rent_amount DECIMAL(10, 2),
            ADD COLUMN IF NOT EXISTS rent_paid_current_month BOOLEAN DEFAULT FALSE,
            ADD COLUMN IF NOT EXISTS water_bill_paid BOOLEAN DEFAULT FALSE,
            ADD COLUMN IF NOT EXISTS electricity_bill_paid BOOLEAN DEFAULT FALSE,
            ADD COLUMN IF NOT EXISTS move_in_date TIMESTAMP,
            ADD COLUMN IF NOT EXISTS due_day_of_month INTEGER DEFAULT 1;
        `);

        // Rename columns to match new schema if needed or just use new ones.
        // The user asked for: tenantName, tenantPhone. 
        // Existing: name, phone. We can map them in the model or rename.
        // Let's rename for consistency with the user's request if strictly needed, 
        // but usually mapping in model is safer. 
        // However, user said "Database Model ... Update Rental/Tenant model to include ... tenantName".
        // I will map 'name' -> 'tenantName' in the model to avoid breaking existing data if any,
        // or I can rename the column. Let's keep 'name' in DB and map it.

        console.log('Schema updated successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error updating schema:', error);
        process.exit(1);
    }
};

updateSchema();
