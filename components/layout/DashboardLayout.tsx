import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useAuth } from '../../contexts/AuthContext';
import SmartBizChat from '../ui/SmartBizChat'; // Import the chat widget

// Import modules
import CreditManager from '../modules/CreditManager';
import RentalManager from '../modules/RentalManager';
import ComplianceHub from '../modules/ComplianceHub';
import VehicleManager from '../modules/VehicleManager';
import TallyIntegration from '../modules/TallyIntegration';
import CyberGuardian from '../modules/CyberGuardian';
import BehavioralAuth from '../modules/BehavioralAuth';
import OrderEntry from '../modules/OrderEntry';
import DeliveryOTP from '../modules/DeliveryOTP';

const DashboardLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeModule, setActiveModule] = useState('dashboard');
  const { user } = useAuth();

  const renderModule = () => {
    switch (activeModule) {
      case 'orders':
        return <OrderEntry />;
      case 'delivery':
        return <DeliveryOTP />;
      case 'credit':
        return <CreditManager />;
      case 'rentals':
        return <RentalManager />;
      case 'compliance':
        return <ComplianceHub />;
      case 'vehicles':
        return <VehicleManager />;
      case 'tally':
        return <TallyIntegration />;
      case 'cyber':
        return <CyberGuardian />;
      case 'security':
        return <BehavioralAuth />;
      default:
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-on-surface mb-4">Welcome back, {user?.name}</h1>
            <p className="text-on-surface-variant">Select a module from the sidebar to get started.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-background text-on-surface overflow-hidden">
      <Sidebar
        sidebarOpen={isSidebarOpen}
        setSidebarOpen={setIsSidebarOpen}
        activeView={activeModule}
        setActiveView={setActiveModule}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-6">
          {renderModule()}
        </main>
      </div>

      {/* Add the Chat Widget here */}
      <SmartBizChat />
    </div>
  );
};

export default DashboardLayout;