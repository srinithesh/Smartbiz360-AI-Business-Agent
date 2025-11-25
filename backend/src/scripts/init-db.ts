
import pool from '../config/db';

const createTables = async () => {
    try {
        console.log('Initializing database tables...');

        // Enable UUID extension
        await pool.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');

        // Users Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Customers Table (for Credit Memory)
        await pool.query(`
      CREATE TABLE IF NOT EXISTS customers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(50),
        email VARCHAR(255),
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Orders Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID REFERENCES users(id),
        customer_name VARCHAR(255) NOT NULL,
        item VARCHAR(255) NOT NULL,
        quantity INTEGER NOT NULL,
        amount DECIMAL(10, 2) NOT NULL,
        payment_type VARCHAR(50) NOT NULL, -- Full, Advance, Credit
        delivery_date TIMESTAMP,
        status VARCHAR(50) DEFAULT 'Pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Credit History Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS credit_history (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        customer_id UUID REFERENCES customers(id),
        amount DECIMAL(10, 2) NOT NULL,
        type VARCHAR(50) NOT NULL, -- Credit, Payment
        description TEXT,
        due_date TIMESTAMP,
        is_paid BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Properties Table (Rental)
        await pool.query(`
      CREATE TABLE IF NOT EXISTS properties (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(255) NOT NULL,
        address TEXT NOT NULL,
        type VARCHAR(50) NOT NULL, -- Building, Complex
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Units Table (Rental)
        await pool.query(`
      CREATE TABLE IF NOT EXISTS units (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        property_id UUID REFERENCES properties(id),
        unit_number VARCHAR(50) NOT NULL,
        type VARCHAR(50) NOT NULL, -- Room, Shop
        rent_amount DECIMAL(10, 2) NOT NULL,
        deposit_amount DECIMAL(10, 2),
        status VARCHAR(50) DEFAULT 'Vacant',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Tenants Table (Rental)
        await pool.query(`
      CREATE TABLE IF NOT EXISTS tenants (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        unit_id UUID REFERENCES units(id),
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        email VARCHAR(255),
        start_date TIMESTAMP NOT NULL,
        end_date TIMESTAMP,
        rent_due_day INTEGER NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Delivery OTPs Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS delivery_otps (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        order_id UUID REFERENCES orders(id),
        otp VARCHAR(10) NOT NULL,
        status VARCHAR(50) DEFAULT 'Pending', -- Pending, Verified
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Reminders Table (GST/Tax/EMI)
        await pool.query(`
      CREATE TABLE IF NOT EXISTS reminders (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        type VARCHAR(50) NOT NULL, -- GST, EMI, Loan, Tax
        title VARCHAR(255) NOT NULL,
        due_date TIMESTAMP NOT NULL,
        status VARCHAR(50) DEFAULT 'Pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Vehicles Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS vehicles (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        number VARCHAR(50) NOT NULL,
        insurance_expiry TIMESTAMP,
        puc_expiry TIMESTAMP,
        fitness_expiry TIMESTAMP,
        road_tax_expiry TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Security Questions Table (AI Auth)
        await pool.query(`
      CREATE TABLE IF NOT EXISTS security_questions (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID REFERENCES users(id),
        question VARCHAR(255) NOT NULL,
        answer_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Scan Requests Table (CyberGuardian)
        await pool.query(`
      CREATE TABLE IF NOT EXISTS scan_requests (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        ssid VARCHAR(255),
        status VARCHAR(50) DEFAULT 'Pending',
        result TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // Tally Settings Table
        await pool.query(`
      CREATE TABLE IF NOT EXISTS tally_settings (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        server_url VARCHAR(255) NOT NULL,
        company_name VARCHAR(255) NOT NULL,
        auth_token VARCHAR(255),
        last_sync TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        console.log('All tables created successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error creating tables:', error);
        process.exit(1);
    }
};

createTables();
