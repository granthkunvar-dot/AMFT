import React from 'react';
import TopNavbar from '../dashboard/TopNavbar';
import Sidebar from '../dashboard/Sidebar';
import InvestigationBanner from '../shared/InvestigationBanner';

const Layout = ({ children }) => {
  return (
    <div className="font-body-md text-body-md text-on-surface h-screen overflow-hidden flex flex-col antialiased">
      <TopNavbar />
      <InvestigationBanner />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        {children}
      </div>
    </div>
  );
};

export default Layout;
