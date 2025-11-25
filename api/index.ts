import backendClient from './backendClient';
import { Order, Customer, OrderStatus } from '../types';

// Orders
export const getOrders = async (): Promise<Order[]> => {
  const res = await backendClient.get('/orders');
  return res.data;
};

export const addOrder = async (orderData: any): Promise<Order> => {
  const res = await backendClient.post('/orders', orderData);
  return res.data;
};

export const updateOrder = async (updatedOrder: any): Promise<Order> => {
  const res = await backendClient.put(`/orders/${updatedOrder.id}`, updatedOrder);
  return res.data;
};

// Customers
export const getCustomers = async (): Promise<Customer[]> => {
  const res = await backendClient.get('/customers');
  return res.data;
};

export const updateCustomer = async (customer: Customer): Promise<Customer> => {
  return customer;
};

// Rentals
export const getProperties = async () => {
  const res = await backendClient.get('/rentals'); // Updated to use new route
  return res.data;
};

export const getTenants = async () => {
  const res = await backendClient.get('/rentals/tenants');
  return res.data;
};

export const addProperty = async (data: any) => {
  const res = await backendClient.post('/rentals/properties', data);
  return res.data;
};

// Compliance
export const getComplianceItems = async () => {
  const res = await backendClient.get('/compliance'); // Updated to use alias
  return res.data.map((r: any) => ({
    id: r.id,
    name: r.title,
    category: r.type,
    dueDate: new Date(r.due_date).toISOString().split('T')[0]
  }));
};

export const addComplianceItem = async (data: any) => {
  const res = await backendClient.post('/compliance', {
    title: data.name,
    type: data.category,
    due_date: data.dueDate,
    status: 'Pending'
  });
  return res.data;
};

// Vehicles
export const getVehicles = async () => {
  const res = await backendClient.get('/vehicles');
  return res.data.map((v: any) => ({
    id: v.id,
    name: `Vehicle ${v.number}`,
    number: v.number,
    insuranceExpiry: new Date(v.insurance_expiry).toISOString().split('T')[0],
    pucExpiry: new Date(v.puc_expiry).toISOString().split('T')[0],
    fcExpiry: new Date(v.fitness_expiry).toISOString().split('T')[0],
    roadTaxExpiry: new Date(v.road_tax_expiry).toISOString().split('T')[0]
  }));
};

export const addVehicle = async (data: any) => {
  const res = await backendClient.post('/vehicles', {
    number: data.number,
    insurance_expiry: data.insuranceExpiry,
    puc_expiry: data.pucExpiry,
    fitness_expiry: data.fcExpiry,
    road_tax_expiry: data.roadTaxExpiry
  });
  return res.data;
};

export const getOrdersByEmployee = async (name: string) => {
  const res = await backendClient.get('/orders');
  return res.data.filter((o: any) => o.employee === name);
};

export const verifyOtp = async (id: string, otp: string) => {
  const res = await backendClient.post('/delivery/verify', { orderId: id, otp });
  return res.data.success;
};

// Auth / Security
export const generateBehavioralQuestions = async (topic: string) => {
  const res = await backendClient.post('/security/generate-questions', { topic });
  return res.data;
};
