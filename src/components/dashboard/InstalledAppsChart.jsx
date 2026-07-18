import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LabelList } from 'recharts';

const InstalledAppsChart = ({ data = [] }) => {
  const CustomYAxisTick = (props) => {
    const { x, y, payload } = props;
    const app = data.find(a => a.name === payload.value);
    
    return (
      <g transform={`translate(${x},${y})`}>
        <text x={-90} y={4} className="material-symbols-outlined text-[14px]" fill="#737686">
          {app ? app.icon : ''}
        </text>
        <text x={-70} y={4} fontSize={12} fill="#191b23">
          {payload.value}
        </text>
      </g>
    );
  };

  const CustomLabel = (props) => {
    const { x, y, width, height, index } = props;
    const app = data[index];
    if (!app) return null;
    return (
      <text x={x + width + 10} y={y + height / 2 + 4} fontSize={12} fill="#191b23">
        {app.percentage}% <tspan fill="#737686">({app.count})</tspan>
      </text>
    );
  };
  return (
    <div className="bg-white rounded-xl border border-outline-variant p-4 soft-shadow flex flex-col min-h-0">
      <div className="flex justify-between items-center mb-4 shrink-0">
        <h3 className="text-sm font-semibold text-on-surface">Top Installed Applications</h3>
        <select className="text-xs border-outline-variant rounded-md py-1 pl-2 pr-8 bg-surface-container-lowest text-on-surface-variant">
          <option>This Week</option>
        </select>
      </div>
      <div className="flex-1 w-full -ml-4 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 70, left: 90, bottom: 0 }} barSize={8}>
            <XAxis type="number" hide domain={[0, 100]} />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={<CustomYAxisTick />} />
            <Bar dataKey="percentage" radius={4} background={{ fill: '#e1e2ed', radius: 4 }}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="#004ac6" />
              ))}
              <LabelList content={<CustomLabel />} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default InstalledAppsChart;
