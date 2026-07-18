import React from 'react';
import KPICard from '../shared/KPICard';

const ProfilingKPIs = ({ data }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-3 shrink-0">
      {data.map((item) => (
        <KPICard 
          key={item.id}
          title={item.title}
          value={item.value}
          icon={item.icon}
          iconColor={item.iconColor}
          detail={item.detail}
        />
      ))}
    </div>
  );
};

export default ProfilingKPIs;
