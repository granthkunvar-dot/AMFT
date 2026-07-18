import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';

const DeviceStorageChart = ({ data = [] }) => {
  return (
    <div className="bg-white rounded-xl border border-outline-variant p-4 soft-shadow flex flex-col min-h-0">
      <div className="flex justify-between items-center mb-4 shrink-0">
        <h3 className="text-sm font-semibold text-on-surface">Device Storage</h3>
        <select className="text-xs border-outline-variant rounded-md py-1 pl-2 pr-8 bg-surface-container-lowest text-on-surface-variant">
          <option>Last 7 Days</option>
        </select>
      </div>
      <div className="flex-1 w-full -ml-4 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e1e2ed" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#737686' }} axisLine={false} tickLine={false} dy={10} />
            <YAxis tick={{ fontSize: 10, fill: '#737686' }} axisLine={false} tickLine={false} domain={[0, 40]} tickCount={5} />
            <Bar dataKey="value" radius={[2, 2, 0, 0]} barSize={40}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="#004ac6" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DeviceStorageChart;
