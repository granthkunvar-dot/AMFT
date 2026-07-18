import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const DonutChart = ({ data = [] }) => {
  return (
    <div className="bg-white rounded-xl border border-outline-variant p-4 soft-shadow flex flex-col min-h-0">
      <h3 className="text-sm font-semibold text-on-surface mb-4 shrink-0">Recovered File Types</h3>
      <div className="flex-1 flex items-center justify-between min-h-0 gap-4">
        <div className="relative w-1/2 h-full max-h-[140px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius="65%"
                outerRadius="85%"
                paddingAngle={0}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-lg font-bold">8,402</span>
            <span className="text-[10px] text-on-surface-variant">Total</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-xs w-1/2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }}></div>
                <span>{item.name}</span>
              </div>
              <span className="font-medium">{item.value}% <span className="text-on-surface-variant">({item.count})</span></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DonutChart;
