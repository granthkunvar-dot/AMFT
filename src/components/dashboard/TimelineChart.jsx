import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Dot } from 'recharts';
const CustomDot = (props) => {
  const { cx, cy } = props;
  return <Dot cx={cx} cy={cy} r={3} fill="#10b981" stroke="#10b981" />;
};

const TimelineChart = ({ data = [] }) => {
  return (
    <div className="bg-white rounded-xl border border-outline-variant p-4 soft-shadow flex flex-col min-h-0">
      <div className="flex justify-between items-center mb-4 shrink-0">
        <h3 className="text-sm font-semibold text-on-surface">Timeline Activity <span className="font-normal text-on-surface-variant">(Events)</span></h3>
        <select className="text-xs border-outline-variant rounded-md py-1 pl-2 pr-8 bg-surface-container-lowest text-on-surface-variant">
          <option>Today</option>
        </select>
      </div>
      <div className="flex-1 w-full -ml-6 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e1e2ed" />
            <XAxis dataKey="time" axisLine={{ stroke: '#c3c6d7' }} tickLine={false} tick={{ fontSize: 10, fill: '#737686' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#737686' }} domain={[0, 100]} tickCount={6} />
            <Line type="monotone" dataKey="events" stroke="#10b981" strokeWidth={1.5} dot={<CustomDot />} activeDot={{ r: 5 }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TimelineChart;
