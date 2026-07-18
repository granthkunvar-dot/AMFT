import React from 'react';
import KPICard from '../shared/KPICard';

const ApkKPIs = ({ data }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-3 shrink-0">
    {data.map((item) => (
      <KPICard key={item.id} title={item.title} value={item.value} icon={item.icon} iconColor={item.iconColor} detail={item.detail} />
    ))}
  </div>
);

export default ApkKPIs;
