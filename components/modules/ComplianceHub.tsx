import React, { useState, useEffect } from 'react';
import { ComplianceItem } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import * as api from '../../api';

const ComplianceHub: React.FC = () => {
  const [items, setItems] = useState<ComplianceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', category: 'GST', dueDate: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const fetchedItems = await api.getComplianceItems();
      setItems(fetchedItems || []);
      setError(null);
    } catch (err) {
      console.error(err);
      // Don't show error, show empty state
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.addComplianceItem(newItem);
      setShowAddForm(false);
      setNewItem({ name: '', category: 'GST', dueDate: '' });
      fetchData();
    } catch (error) {
      console.error("Failed to add item", error);
      alert("Failed to add item");
    }
  };

  const getDaysLeft = (dueDate: string) => {
    const diff = new Date(dueDate).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-on-surface">Compliance Reminder Hub</h1>
        <Button onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? 'Cancel' : '+ Add Reminder'}
        </Button>
      </div>

      {showAddForm && (
        <Card header={<h2 className="text-xl font-semibold">Add New Reminder</h2>}>
          <form onSubmit={handleAddItem} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-on-surface-variant">Title</label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                value={newItem.name}
                onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Category</label>
                <select
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                  value={newItem.category}
                  onChange={e => setNewItem({ ...newItem, category: e.target.value })}
                >
                  <option value="GST">GST</option>
                  <option value="Tax">Tax</option>
                  <option value="EMI">EMI</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant">Due Date</label>
                <input
                  type="date"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-surface-variant p-2"
                  value={newItem.dueDate}
                  onChange={e => setNewItem({ ...newItem, dueDate: e.target.value })}
                  required
                />
              </div>
            </div>
            <Button type="submit">Save Reminder</Button>
          </form>
        </Card>
      )}

      <Card className="!p-0">
        {isLoading ? (
          <p className="p-6 text-center">Loading compliance items...</p>
        ) : items.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-on-surface-variant">No compliance reminders found.</p>
            <p className="text-sm text-gray-500 mt-2">Add a new reminder to get started.</p>
          </div>
        ) : (
          <ul className="divide-y divide-outline/20">
            {items.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()).map(item => {
              const daysLeft = getDaysLeft(item.dueDate);
              const isOverdue = daysLeft < 0;
              const isSoon = daysLeft <= 7 && daysLeft >= 0;

              return (
                <li key={item.id} className="py-4 px-6 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-on-surface">{item.name}</p>
                    <p className="text-sm text-on-surface-variant">Category: {item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${isOverdue ? 'text-error' : isSoon ? 'text-yellow-500' : 'text-on-surface'}`}>
                      {isOverdue ? `Overdue by ${Math.abs(daysLeft)} days` : `${daysLeft} days left`}
                    </p>
                    <p className="text-sm text-on-surface-variant">Due: {item.dueDate}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
};

export default ComplianceHub;