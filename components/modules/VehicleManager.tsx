import React, { useState, useEffect } from 'react';
import { Vehicle } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import * as api from '../../api';

const VehicleManager: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    number: '',
    insuranceExpiry: '',
    pucExpiry: '',
    fcExpiry: '',
    roadTaxExpiry: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const fetchedVehicles = await api.getVehicles();
      setVehicles(fetchedVehicles || []);
      setError(null);
    } catch (err) {
      console.error(err);
      setVehicles([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.addVehicle(newVehicle);
      setShowAddForm(false);
      setNewVehicle({
        number: '',
        insuranceExpiry: '',
        pucExpiry: '',
        fcExpiry: '',
        roadTaxExpiry: ''
      });
      fetchData();
    } catch (error) {
      console.error("Failed to add vehicle", error);
      alert("Failed to add vehicle");
    }
  };

  const getDaysLeft = (dueDate: string) => {
    const diff = new Date(dueDate).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  const ReminderItem: React.FC<{ label: string; date: string }> = ({ label, date }) => {
    const daysLeft = getDaysLeft(date);
    const isOverdue = daysLeft < 0;
    const isSoon = daysLeft <= 30 && daysLeft >= 0;

    return (
      <div className="flex justify-between items-center text-sm">
        <span className="text-on-surface-variant">{label}:</span>
        <span className={`font-medium ${isOverdue ? 'text-error' : isSoon ? 'text-yellow-500' : 'text-on-surface'}`}>
          {date} ({daysLeft > 0 ? `${daysLeft} days left` : `overdue ${Math.abs(daysLeft)} days`})
        </span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-on-surface">Vehicle Reminder System</h1>
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : '+ Add Vehicle'}
        </Button>
      </div>

      {showAddForm && (
        <Card header={<h2 className="text-xl font-semibold">Add New Vehicle</h2>}>
          <form onSubmit={handleAddVehicle} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-on-surface-variant">Vehicle Number</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                value={newVehicle.number}
                onChange={e => setNewVehicle({ ...newVehicle, number: e.target.value })}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Insurance Expiry</label>
                <input
                  type="date"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                  value={newVehicle.insuranceExpiry}
                  onChange={e => setNewVehicle({ ...newVehicle, insuranceExpiry: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">PUC Expiry</label>
                <input
                  type="date"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                  value={newVehicle.pucExpiry}
                  onChange={e => setNewVehicle({ ...newVehicle, pucExpiry: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Fitness Cert Expiry</label>
                <input
                  type="date"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                  value={newVehicle.fcExpiry}
                  onChange={e => setNewVehicle({ ...newVehicle, fcExpiry: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Road Tax Expiry</label>
                <input
                  type="date"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                  value={newVehicle.roadTaxExpiry}
                  onChange={e => setNewVehicle({ ...newVehicle, roadTaxExpiry: e.target.value })}
                  required
                />
              </div>
            </div>
            <Button type="submit">Save Vehicle</Button>
          </form>
        </Card>
      )}

      {isLoading ? (
        <p>Loading vehicles...</p>
      ) : vehicles.length === 0 ? (
        <div className="p-6 text-center">
          <p className="text-on-surface-variant">No vehicles found.</p>
          <p className="text-sm text-gray-500 mt-2">Add a vehicle to track documents.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {vehicles.map(vehicle => (
            <Card key={vehicle.id} header={
              <div>
                <h2 className="text-xl font-semibold">{vehicle.name}</h2>
                <p className="text-sm font-mono text-on-surface-variant">{vehicle.number}</p>
              </div>
            }>
              <div className="space-y-3">
                <ReminderItem label="Insurance" date={vehicle.insuranceExpiry} />
                <ReminderItem label="PUC" date={vehicle.pucExpiry} />
                <ReminderItem label="Fitness Cert (FC)" date={vehicle.fcExpiry} />
                <ReminderItem label="Road Tax" date={vehicle.roadTaxExpiry} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default VehicleManager;