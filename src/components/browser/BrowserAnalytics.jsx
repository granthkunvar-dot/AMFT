import React from 'react';
import { PieChart, Pie, Cell, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-container-highest border border-outline-variant p-2 rounded shadow-md text-[10px]">
        <p className="font-semibold text-on-surface mb-1">{payload[0].payload.name || payload[0].payload.hour}</p>
        <p className="text-primary">{`Visits: ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const BrowserAnalytics = ({ analyticsData }) => {
  return (
    <div className="h-full overflow-y-auto p-4 space-y-4 bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[250px]">
        
        {/* Top Domains */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex flex-col soft-shadow">
          <h3 className="text-xs font-semibold text-on-surface mb-2">Top Domains</h3>
          <div className="flex-1 min-h-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analyticsData.topDomains}
                  cx="50%"
                  cy="50%"
                  innerRadius="50%"
                  outerRadius="80%"
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {analyticsData.topDomains.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Legend Overlay */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 text-[9px]">
              {analyticsData.topDomains.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }}></div>
                  <span className="text-on-surface-variant w-20 truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Hours */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex flex-col soft-shadow">
          <h3 className="text-xs font-semibold text-on-surface mb-2">Most Active Hours</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData.activeHours} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <XAxis dataKey="hour" tick={{ fontSize: 9, fill: '#8b929a' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 9, fill: '#8b929a' }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="visits" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: '#10b981' }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[250px]">
        {/* Browser Usage */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex flex-col soft-shadow">
          <h3 className="text-xs font-semibold text-on-surface mb-2">Browser Usage</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData.browserUsage} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#8b929a' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 9, fill: '#8b929a' }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                <Bar dataKey="usage" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        {/* Placeholder for Timeline Overview Chart */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex flex-col soft-shadow items-center justify-center text-outline">
           <span className="material-symbols-outlined text-3xl mb-2">insights</span>
           <p className="text-xs">Advanced Network Telemetry coming soon</p>
        </div>
      </div>
    </div>
  );
};

export default BrowserAnalytics;
