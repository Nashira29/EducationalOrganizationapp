import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Courses from './components/Courses';
import Students from './components/Students';
import Teachers from './components/Teachers';
import Announcements from './components/Announcements';

function App() {
  const [currentSection, setCurrentSection] = useState('dashboard');

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'courses':
        return <Courses />;
      case 'students':
        return <Students />;
      case 'teachers':
        return <Teachers />;
      case 'announcements':
        return <Announcements />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout 
      currentSection={currentSection} 
      onSectionChange={setCurrentSection}
    >
      {renderCurrentSection()}
    </Layout>
  );
}

export default App;