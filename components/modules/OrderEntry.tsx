import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Card from '../ui/Card';
import Button from '../ui/Button';
import backendClient from '../../api/backendClient';

const OrderEntry: React.FC = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        customerName: '',
        item: '',
        quantity: 1,
        amount: 0,
        paymentType: 'Full',
        deliveryDate: ''
    });

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await backendClient.get('/orders');
            setOrders(res.data);
        } catch (error) {
            console.error('Failed to fetch orders', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const payload = {
                customerName: formData.customerName,
                itemName: formData.item, // Map 'item' state to 'itemName'
                quantity: formData.quantity,
                amount: formData.amount,
                paymentType: formData.paymentType,
                deliveryDate: formData.deliveryDate
            };

            const res = await backendClient.post('/orders', payload);

            if (res.data.success) {
                alert('Order added successfully!');
                fetchOrders();
                setFormData({
                    customerName: '',
                    item: '',
                    quantity: 1,
                    amount: 0,
                    paymentType: 'Full',
                    deliveryDate: ''
                });
            } else {
                alert(res.data.message || 'Failed to add order');
            }
        } catch (error: any) {
            console.error('Failed to add order', error);
            const msg = error.response?.data?.message || 'Failed to add order, please try again later';
            alert(msg);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-on-surface">Employee Order Entry</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card header={<h2 className="text-xl font-semibold">New Order</h2>}>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-on-surface-variant">Customer Name</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                value={formData.customerName}
                                onChange={e => setFormData({ ...formData, customerName: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-on-surface-variant">Item</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                value={formData.item}
                                onChange={e => setFormData({ ...formData, item: e.target.value })}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-on-surface-variant">Quantity</label>
                                <input
                                    type="number"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                    value={formData.quantity}
                                    onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-on-surface-variant">Amount</label>
                                <input
                                    type="number"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                    value={formData.amount}
                                    onChange={e => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-on-surface-variant">Payment Type</label>
                            <select
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                value={formData.paymentType}
                                onChange={e => setFormData({ ...formData, paymentType: e.target.value })}
                            >
                                <option value="Full">Full Payment</option>
                                <option value="Advance">Advance</option>
                                <option value="Credit">Credit</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-on-surface-variant">Delivery Date</label>
                            <input
                                type="date"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
                                value={formData.deliveryDate}
                                onChange={e => setFormData({ ...formData, deliveryDate: e.target.value })}
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full">Add Order</Button>
                    </form>
                </Card>

                <Card header={<h2 className="text-xl font-semibold">Recent Orders</h2>}>
                    <div className="overflow-auto max-h-[500px]">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-800">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Item</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                                {orders.map((order: any) => (
                                    <tr key={order.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{order.customer_name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{order.item} ({order.quantity})</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default OrderEntry;
