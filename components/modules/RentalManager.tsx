import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import backendClient from '../../api/backendClient';

interface Tenant {
  id: string;
  rentedHouseNumber: string;
  tenantName: string;
  tenantPhone: string;
  monthlyRentAmount: number;
  rentPaidForCurrentMonth: boolean;
  waterBillPaid: boolean;
  electricityBillPaid: boolean;
  moveInDate: string;
  dueDayOfMonth: number;
}

const RentalManager: React.FC = () => {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [incomeData, setIncomeData] = useState<any[]>([]);
  const [reminders, setReminders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newTenant, setNewTenant] = useState({
    rentedHouseNumber: '',
    tenantName: '',
    tenantPhone: '',
    monthlyRentAmount: 0,
    rentPaidForCurrentMonth: false,
    waterBillPaid: false,
    electricityBillPaid: false,
    moveInDate: '',
    dueDayOfMonth: 1
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [tenantsRes, incomeRes, remindersRes] = await Promise.all([
        backendClient.get('/rentals/tenants'),
        backendClient.get('/rentals/income'),
        backendClient.get('/rentals/reminders')
      ]);

      setTenants(tenantsRes.data);
      setIncomeData(incomeRes.data);
      setReminders(remindersRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTenant = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await backendClient.post('/rentals/tenants', newTenant);
      setShowAddForm(false);
      setNewTenant({
        rentedHouseNumber: '',
        tenantName: '',
        tenantPhone: '',
        monthlyRentAmount: 0,
        rentPaidForCurrentMonth: false,
        waterBillPaid: false,
        electricityBillPaid: false,
        moveInDate: '',
        dueDayOfMonth: 1
      });
      fetchData();
      alert("Tenant added successfully!");
    } catch (error) {
      console.error("Failed to add tenant", error);
      alert("Failed to add tenant");
    }
  };

  const updatePaymentStatus = async (id: string, field: string, value: boolean) => {
    try {
      await backendClient.patch(`/rentals/tenant/${id}/payment`, { [field]: value });
      fetchData();
    } catch (error) {
      console.error("Failed to update payment", error);
    }
  };

  if (isLoading) return <p className="p-6 text-center">Loading rental data...</p>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-on-surface">Rental Property Manager</h1>
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : '+ Add Tenant'}
        </Button>
      </div>

      {/* Add Tenant Form */}
      {showAddForm && (
        <Card header={<h2 className="text-xl font-semibold">Add New Tenant</h2>}>
          <form onSubmit={handleAddTenant} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">House Number</label>
                <input type="text" className="mt-1 block w-full rounded-md border-gray-300 bg-surface-variant p-2"
                  value={newTenant.rentedHouseNumber} onChange={e => setNewTenant({ ...newTenant, rentedHouseNumber: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Tenant Name</label>
                <input type="text" className="mt-1 block w-full rounded-md border-gray-300 bg-surface-variant p-2"
                  value={newTenant.tenantName} onChange={e => setNewTenant({ ...newTenant, tenantName: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Phone</label>
                <input type="text" className="mt-1 block w-full rounded-md border-gray-300 bg-surface-variant p-2"
                  value={newTenant.tenantPhone} onChange={e => setNewTenant({ ...newTenant, tenantPhone: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Monthly Rent</label>
                <input type="number" className="mt-1 block w-full rounded-md border-gray-300 bg-surface-variant p-2"
                  value={newTenant.monthlyRentAmount} onChange={e => setNewTenant({ ...newTenant, monthlyRentAmount: parseFloat(e.target.value) })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Move In Date</label>
                <input type="date" className="mt-1 block w-full rounded-md border-gray-300 bg-surface-variant p-2"
                  value={newTenant.moveInDate} onChange={e => setNewTenant({ ...newTenant, moveInDate: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Due Day (1-31)</label>
                <input type="number" className="mt-1 block w-full rounded-md border-gray-300 bg-surface-variant p-2"
                  value={newTenant.dueDayOfMonth} onChange={e => setNewTenant({ ...newTenant, dueDayOfMonth: parseInt(e.target.value) })} required />
              </div>
            </div>
            <div className="flex gap-4">
              <label className="flex items-center"><input type="checkbox" checked={newTenant.rentPaidForCurrentMonth} onChange={e => setNewTenant({ ...newTenant, rentPaidForCurrentMonth: e.target.checked })} className="mr-2" /> Rent Paid</label>
              <label className="flex items-center"><input type="checkbox" checked={newTenant.waterBillPaid} onChange={e => setNewTenant({ ...newTenant, waterBillPaid: e.target.checked })} className="mr-2" /> Water Paid</label>
              <label className="flex items-center"><input type="checkbox" checked={newTenant.electricityBillPaid} onChange={e => setNewTenant({ ...newTenant, electricityBillPaid: e.target.checked })} className="mr-2" /> Electricity Paid</label>
            </div>
            <Button type="submit">Save Tenant</Button>
          </form>
        </Card>
      )}

      {/* Reminders Panel */}
      {reminders.length > 0 && (
        <Card className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500">
          <h3 className="text-lg font-bold text-red-700 dark:text-red-400 mb-2">⚠️ Payment Reminders</h3>
          <ul className="list-disc list-inside space-y-1">
            {reminders.map((r, idx) => (
              <li key={idx} className="text-on-surface">
                {r.message} {r.isOverdue && <span className="font-bold text-red-600">(OVERDUE)</span>}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tenant List */}
        <Card header={<h2 className="text-xl font-semibold">All Tenants</h2>}>
          <div className="space-y-4 max-h-[500px] overflow-y-auto">
            {tenants.length === 0 ? (
              <p className="text-on-surface-variant text-center py-4">No tenants found.</p>
            ) : (
              tenants.map(tenant => (
                <div key={tenant.id} className="p-4 bg-surface-variant/60 rounded-lg border border-outline/20">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg text-on-surface">{tenant.tenantName}</h3>
                      <p className="text-sm text-on-surface-variant">House: {tenant.rentedHouseNumber} | Phone: {tenant.tenantPhone}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">${tenant.monthlyRentAmount}/mo</p>
                      <p className="text-xs text-on-surface-variant">Due Day: {tenant.dueDayOfMonth}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-3 text-sm">
                    <div className={`p-2 rounded text-center cursor-pointer ${tenant.rentPaidForCurrentMonth ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                      onClick={() => updatePaymentStatus(tenant.id, 'rentPaidForCurrentMonth', !tenant.rentPaidForCurrentMonth)}>
                      Rent: {tenant.rentPaidForCurrentMonth ? 'PAID' : 'UNPAID'}
                    </div>
                    <div className={`p-2 rounded text-center cursor-pointer ${tenant.waterBillPaid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
                      onClick={() => updatePaymentStatus(tenant.id, 'waterBillPaid', !tenant.waterBillPaid)}>
                      Water: {tenant.waterBillPaid ? 'PAID' : 'PENDING'}
                    </div>
                    <div className={`p-2 rounded text-center cursor-pointer ${tenant.electricityBillPaid ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}
                      onClick={() => updatePaymentStatus(tenant.id, 'electricityBillPaid', !tenant.electricityBillPaid)}>
                      Elec: {tenant.electricityBillPaid ? 'PAID' : 'PENDING'}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">Click status to toggle</p>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Income Chart */}
        <Card header={<h2 className="text-xl font-semibold">Real Rental Income</h2>}>
          <div className="h-80">
            {incomeData.length === 0 || incomeData.every(d => d.income === 0) ? (
              <div className="h-full flex items-center justify-center text-on-surface-variant">
                No rental income data yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={incomeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--md-sys-color-outline)" />
                  <XAxis dataKey="name" tick={{ fill: 'var(--md-sys-color-on-surface-variant)' }} />
                  <YAxis tick={{ fill: 'var(--md-sys-color-on-surface-variant)' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--md-sys-color-surface)',
                      borderColor: 'var(--md-sys-color-outline)'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="income" fill="var(--md-sys-color-primary)" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RentalManager;