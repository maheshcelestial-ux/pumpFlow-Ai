import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import StationDetail from './views/StationDetail';
import Traceability from './views/Traceability';
import Advisor from './views/Advisor';
import SystemDocs from './views/SystemDocs';
import { generateStations } from './services/mockData';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const stations = generateStations();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stations={stations} />;
      case 'stations':
        return <StationDetail stations={stations} />;
      case 'traceability':
        return <Traceability />;
      case 'advisor':
        return <Advisor />;
      case 'system':
        return <SystemDocs />;
      default:
        return <Dashboard stations={stations} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
