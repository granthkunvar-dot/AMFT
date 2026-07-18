import React from 'react';

const AcquisitionMethods = ({ methods }) => {
  return (
    <div className="mb-3">
      <h3 className="font-headline-sm text-sm font-semibold text-on-surface mb-2">Acquisition Methods</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
        {methods.map((method) => (
          <div key={method.id} className={`bg-surface rounded-lg border p-3 flex flex-col relative overflow-hidden group hover:border-primary transition-colors cursor-pointer ${method.riskBg}`}>
            {/* Risk Indicator */}
            <div className={`absolute top-0 right-0 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest ${method.riskColor} bg-surface-container-lowest border-b border-l border-outline-variant/30 rounded-bl`}>
              {method.riskLevel} Risk
            </div>
            
            <div className="flex items-center gap-2 mb-2 mt-1">
              <span className={`material-symbols-outlined text-[20px] ${method.riskColor}`}>{method.icon}</span>
              <h4 className="font-semibold text-xs text-on-surface">{method.title}</h4>
            </div>
            
            <p className="text-[10px] text-on-surface-variant mb-3 flex-1">
              {method.description}
            </p>
            
            <div className="space-y-1 text-[9px] text-outline">
              <div className="flex justify-between">
                <span>Time:</span>
                <span className="font-medium text-on-surface">{method.estimatedTime}</span>
              </div>
              <div className="flex justify-between">
                <span>Size:</span>
                <span className="font-medium text-on-surface truncate ml-2 text-right">{method.evidenceSize}</span>
              </div>
              <div className="flex justify-between">
                <span>Req:</span>
                <span className="font-medium text-on-surface truncate ml-2 text-right">{method.requirements}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AcquisitionMethods;
