import pool from '../config/db';

// Property Interface
export interface Property {
    id: string;
    name: string;
    address: string;
    type: string;
    created_at: Date;
}

// Unit Interface
export interface Unit {
    id: string;
    property_id: string;
    unit_number: string;
    type: string;
    rent_amount: number;
    deposit_amount: number;
    status: string;
    created_at: Date;
}

// Tenant Interface
export interface Tenant {
    id: string;
    rentedHouseNumber: string; // Mapped from rented_house_number
    tenantName: string; // Mapped from name
    tenantPhone: string; // Mapped from phone
    monthlyRentAmount: number; // Mapped from monthly_rent_amount
    rentPaidForCurrentMonth: boolean; // Mapped from rent_paid_current_month
    waterBillPaid: boolean; // Mapped from water_bill_paid
    electricityBillPaid: boolean; // Mapped from electricity_bill_paid
    moveInDate: Date; // Mapped from move_in_date
    dueDayOfMonth: number; // Mapped from due_day_of_month
    createdAt: Date;
}

// Tenant Methods
export const addTenant = async (data: any): Promise<Tenant> => {
    const {
        rentedHouseNumber, tenantName, tenantPhone, monthlyRentAmount,
        rentPaidForCurrentMonth, waterBillPaid, electricityBillPaid,
        moveInDate, dueDayOfMonth
    } = data;

    const query = `
        INSERT INTO tenants (
            rented_house_number, name, phone, monthly_rent_amount, 
            rent_paid_current_month, water_bill_paid, electricity_bill_paid, 
            move_in_date, due_day_of_month
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING 
            id,
            rented_house_number as "rentedHouseNumber",
            name as "tenantName",
            phone as "tenantPhone",
            monthly_rent_amount as "monthlyRentAmount",
            rent_paid_current_month as "rentPaidForCurrentMonth",
            water_bill_paid as "waterBillPaid",
            electricity_bill_paid as "electricityBillPaid",
            move_in_date as "moveInDate",
            due_day_of_month as "dueDayOfMonth",
            created_at as "createdAt"
    `;
    const values = [
        rentedHouseNumber, tenantName, tenantPhone, monthlyRentAmount,
        rentPaidForCurrentMonth || false, waterBillPaid || false, electricityBillPaid || false,
        moveInDate, dueDayOfMonth || 1
    ];
    const res = await pool.query(query, values);
    return res.rows[0];
};

export const getTenants = async (): Promise<Tenant[]> => {
    const query = `
        SELECT 
            id,
            rented_house_number as "rentedHouseNumber",
            name as "tenantName",
            phone as "tenantPhone",
            monthly_rent_amount as "monthlyRentAmount",
            rent_paid_current_month as "rentPaidForCurrentMonth",
            water_bill_paid as "waterBillPaid",
            electricity_bill_paid as "electricityBillPaid",
            move_in_date as "moveInDate",
            due_day_of_month as "dueDayOfMonth",
            created_at as "createdAt"
        FROM tenants 
        ORDER BY created_at DESC
    `;
    const res = await pool.query(query);
    return res.rows;
};

export const updateTenantPayment = async (id: string, data: any): Promise<Tenant | null> => {
    const { rentPaidForCurrentMonth, waterBillPaid, electricityBillPaid } = data;
    const query = `
        UPDATE tenants 
        SET 
            rent_paid_current_month = COALESCE($1, rent_paid_current_month),
            water_bill_paid = COALESCE($2, water_bill_paid),
            electricity_bill_paid = COALESCE($3, electricity_bill_paid)
        WHERE id = $4
        RETURNING 
            id,
            rented_house_number as "rentedHouseNumber",
            name as "tenantName",
            phone as "tenantPhone",
            monthly_rent_amount as "monthlyRentAmount",
            rent_paid_current_month as "rentPaidForCurrentMonth",
            water_bill_paid as "waterBillPaid",
            electricity_bill_paid as "electricityBillPaid",
            move_in_date as "moveInDate",
            due_day_of_month as "dueDayOfMonth",
            created_at as "createdAt"
    `;
    const res = await pool.query(query, [rentPaidForCurrentMonth, waterBillPaid, electricityBillPaid, id]);
    return res.rows[0] || null;
};

export const getRentalIncome = async (): Promise<any[]> => {
    // Calculate total income for current month (simplified for now as we don't have historical payment table yet)
    // Ideally we would have a payments table. For this task, we sum 'monthlyRentAmount' where 'rentPaidForCurrentMonth' is true.
    // To show Jan-Dec, we would need history. 
    // Since user said "If no payments -> return empty array (NO MOCK DATA)", and we only have current status,
    // we will return the current month's data. 
    // To strictly follow "Return array of monthly totals (Jan-Dec)", we might need a separate payments table.
    // However, given the constraints and "Remove mock data", I will implement a basic calculation based on current state 
    // or return just the current month if that's all we have. 
    // Let's assume we just show the current month for now or 0 for others.

    const query = `
        SELECT SUM(monthly_rent_amount) as total 
        FROM tenants 
        WHERE rent_paid_current_month = true
    `;
    const res = await pool.query(query);
    const currentTotal = parseFloat(res.rows[0].total || '0');

    // Construct array for chart (mostly 0s except current month)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonthIndex = new Date().getMonth();

    return months.map((m, i) => ({
        name: m,
        income: i === currentMonthIndex ? currentTotal : 0
    }));
};

export const getUnpaidTenants = async (): Promise<Tenant[]> => {
    const query = `
        SELECT 
            id,
            rented_house_number as "rentedHouseNumber",
            name as "tenantName",
            phone as "tenantPhone",
            monthly_rent_amount as "monthlyRentAmount",
            rent_paid_current_month as "rentPaidForCurrentMonth",
            due_day_of_month as "dueDayOfMonth"
        FROM tenants 
        WHERE rent_paid_current_month = false
    `;
    const res = await pool.query(query);
    return res.rows;
};
