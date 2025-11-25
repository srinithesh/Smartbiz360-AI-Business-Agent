import React, { useState, useEffect } from 'react';
import { Customer } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import backendClient from '../../api/backendClient';
import * as api from '../../api';

const CreditManager: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [creditHistory, setCreditHistory] = useState<any[]>([]);

  // Form state
  const [amount, setAmount] = useState(0);
  const [type, setType] = useState('Credit');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setIsLoading(true);
      const res = await api.getCustomers();
      setCustomers(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchHistory = async (customerId: string) => {
    try {
      const res = await backendClient.get(`/customers/${customerId}/credit`);
      setCreditHistory(res.data);
    } catch (error) {
      console.error('Failed to fetch history', error);
    }
  };

  const handleCustomerSelect = (c: Customer) => {
    setSelectedCustomer(c);
    if (c.id) fetchHistory(c.id);
  };

  const handleAddTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer?.id) return;

    try {
      await backendClient.post('/customers/credit', {
        customerId: selectedCustomer.id,
        amount,
        type,
        description,
        dueDate: type === 'Credit' ? dueDate : null,
        isPaid: type === 'Payment'
      });
      alert('Transaction added successfully');
      fetchHistory(selectedCustomer.id);
      setAmount(0);
      setDescription('');
      setDueDate('');
    } catch (error) {
      console.error('Failed to add transaction', error);
      alert('Failed to add transaction');
    }
  };

  const handleAnalyze = async (customer: Customer) => {
    if (!customer.id) return;
    alert("AI Analysis triggered (Simulation)");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-on-surface">Smart Credit Memory</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <Card header={<h2 className="text-xl font-semibold">Customers</h2>}>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {customers.map(c => (
                <li key={c.id} onClick={() => handleCustomerSelect(c)} className={`cursor-pointer p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md ${selectedCustomer?.id === c.id ? 'bg-primary-container' : ''}`}>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-gray-500">{c.phone}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="md:col-span-2 space-y-6">
          {selectedCustomer ? (
            <>
              <Card>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedCustomer.name}</h2>
                    <p className="text-gray-500">{selectedCustomer.email}</p>
                    <p className="text-gray-500">{selectedCustomer.address}</p>
                  </div>
                  <Button onClick={() => handleAnalyze(selectedCustomer)} variant="outlined">
                    Run AI Analysis
                  </Button>
                </div>
              </Card>

              <Card header={<h2 className="text-xl font-semibold">Add Transaction</h2>}>
                <form onSubmit={handleAddTransaction} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant">Type</label>
                      <select
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                        value={type}
                        onChange={e => setType(e.target.value)}
                      >
                        <option value="Credit">Credit (Given)</option>
                        <option value="Payment">Payment (Received)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant">Amount</label>
                      <input
                        type="number"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                        value={amount}
                        onChange={e => setAmount(parseFloat(e.target.value))}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-on-surface-variant">Description</label>
                    <input
                      type="text"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                    />
                  </div>
                  {type === 'Credit' && (
                    <div>
                      <label className="block text-sm font-medium text-on-surface-variant">Due Date</label>
                      <input
                        type="date"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                        value={dueDate}
                        onChange={e => setDueDate(e.target.value)}
                        required
                      />
                    </div>
                  )}
                  <Button type="submit">Add Transaction</Button>
                </form>
              </Card>

              <Card header={<h2 className="text-xl font-semibold">Transaction History</h2>}>
                <div className="overflow-auto max-h-[300px]">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-800">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                      {creditHistory.map((h: any) => (
                        <tr key={h.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(h.created_at).toLocaleDateString()}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className={`px-2 py-1 rounded-full text-xs ${h.type === 'Payment' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {h.type}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">${h.amount}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{h.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              Select a customer to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreditManager;