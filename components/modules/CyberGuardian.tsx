import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { SecurityScanResult } from '../../types';
import backendClient from '../../api/backendClient';

const CyberGuardian: React.FC = () => {
  const [networkDescription, setNetworkDescription] = useState('Our office uses a TP-Link router with the default wifi password "admin". We have a public server with port 21 open for FTP access.');
  const [scanResult, setScanResult] = useState<SecurityScanResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [previousScans, setPreviousScans] = useState<any[]>([]);

  useEffect(() => {
    fetchScans();
  }, []);

  const fetchScans = async () => {
    try {
      const res = await backendClient.get('/scan');
      setPreviousScans(res.data);
    } catch (error) {
      console.error('Failed to fetch scans', error);
    }
  };

  const handleScan = async () => {
    if (!networkDescription) return;
    setIsLoading(true);
    setScanResult(null);
    try {
      const res = await backendClient.post('/scan', { ssid: networkDescription });
      // In a real app, we might poll for results or get them immediately
      // For now, we simulate the result based on the response or just show success
      alert('Scan started. Check back later for results.');
      fetchScans();
    } catch (error) {
      console.error('Scan failed', error);
      alert('Scan failed');
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (risk: 'High' | 'Medium' | 'Low') => {
    switch (risk) {
      case 'High': return 'border-error bg-red-50 dark:bg-red-900/20';
      case 'Medium': return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'Low': return 'border-green-500 bg-green-50 dark:bg-green-900/20';
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-on-surface">AI CyberGuardian</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <Card header={<h2 className="text-xl font-semibold">Network Analysis</h2>}>
            <div className="space-y-4">
              <p className="text-on-surface-variant">
                Describe your business network setup, and the AI will scan for potential vulnerabilities.
              </p>
              <textarea
                value={networkDescription}
                onChange={(e) => setNetworkDescription(e.target.value)}
                rows={5}
                className="w-full p-2 border rounded-md bg-surface-variant/60 dark:bg-surface-variant/30 border-outline"
                placeholder="e.g., We use a Netgear router..."
              />
              <Button onClick={handleScan} isLoading={isLoading} className="w-full">
                {isLoading ? 'Scanning...' : 'Run AI Security Scan'}
              </Button>
            </div>
          </Card>
        </div>
        <div>
          <Card header={<h2 className="text-xl font-semibold">Previous Scans</h2>}>
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {previousScans.map((scan: any) => (
                <li key={scan.id} className="py-3">
                  <div className="flex justify-between">
                    <span className="font-medium">{new Date(scan.created_at).toLocaleDateString()}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${scan.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {scan.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{scan.result || 'No result yet'}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CyberGuardian;