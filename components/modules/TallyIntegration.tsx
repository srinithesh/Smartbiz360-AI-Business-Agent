import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import backendClient from '../../api/backendClient';

const TallyIntegration: React.FC = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [settings, setSettings] = useState({
    serverUrl: '',
    companyName: '',
    authToken: ''
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await backendClient.get('/tally/settings');
      if (res.data) {
        setSettings({
          serverUrl: res.data.server_url,
          companyName: res.data.company_name,
          authToken: res.data.auth_token || ''
        });
      }
    } catch (error) {
      console.error('Failed to fetch Tally settings', error);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await backendClient.post('/tally/settings', settings);
      alert('Settings saved successfully');
    } catch (error) {
      console.error('Failed to save settings', error);
      alert('Failed to save settings');
    }
  };

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      await backendClient.post('/tally/sync', {});
      alert("Invoice data sync initiated with Tally ERP.");
    } catch (error) {
      console.error('Sync failed', error);
      alert('Sync failed');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-on-surface">Tally ERP Integration</h1>

      <Card header={<h2 className="text-xl font-semibold">Configuration</h2>}>
        <form onSubmit={handleSaveSettings} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-on-surface-variant">Tally Server URL</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
              value={settings.serverUrl}
              onChange={e => setSettings({ ...settings, serverUrl: e.target.value })}
              placeholder="http://localhost:9000"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface-variant">Company Name</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
              value={settings.companyName}
              onChange={e => setSettings({ ...settings, companyName: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-on-surface-variant">Auth Token (Optional)</label>
            <input
              type="password"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50 bg-surface-variant text-on-surface p-2"
              value={settings.authToken}
              onChange={e => setSettings({ ...settings, authToken: e.target.value })}
            />
          </div>
          <Button type="submit">Save Settings</Button>
        </form>
      </Card>

      <Card header={<h2 className="text-xl font-semibold">Data Synchronization</h2>}>
        <div className="space-y-4">
          <p className="text-on-surface-variant">
            Automate your accounting by syncing invoice data directly to Tally ERP.
          </p>
          <div className="flex space-x-4 pt-2">
            <Button onClick={handleSync} isLoading={isSyncing}>
              Sync Invoice Data
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TallyIntegration;