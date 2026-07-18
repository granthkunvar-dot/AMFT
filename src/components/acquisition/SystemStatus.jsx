import React from 'react';
import KPICard from '../shared/KPICard';

const SystemStatus = ({ data }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-3 shrink-0">
      {data.map((card, index) => (
        <KPICard 
          key={index}
          title={card.title}
          value={card.value}
          icon={card.icon}
          iconColor={card.iconColor}
          detail={card.detail}
        />
      ))}
    </div>
  );
};

export default SystemStatus;
