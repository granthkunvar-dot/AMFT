import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import KPICard from '../components/shared/KPICard';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { timelineKpiData, timelineEventsData, timelineModules, timelineSeverities, activityByHourData, eventDistributionData, investigatorActivityData } from '../data/timelineData';

const severityConfig = {
  info: { color: 'text-secondary', bg: 'bg-secondary/10', border: 'border-secondary/20', dot: 'bg-secondary' },
  warning: { color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10', border: 'border-[#F59E0B]/20', dot: 'bg-[#F59E0B]' },
  critical: { color: 'text-error', bg: 'bg-error/10', border: 'border-error/20', dot: 'bg-error' },
};

import { useNavigate } from 'react-router-dom';
import { useInvestigation } from '../context/InvestigationContext';

const Timeline = () => {
  const navigate = useNavigate();
  const { evidenceStats } = useInvestigation();
  const [moduleFilter, setModuleFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [search, setSearch] = useState('');

  if (!evidenceStats.hasTimeline) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">timeline</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">No timeline generated.</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              Investigation timeline could not be compiled. Process evidence or verify database files first.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => navigate('/acquisition')}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-primary text-on-primary rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity shadow-sm"
              >
                <span className="material-symbols-outlined text-[16px]">phonelink_setup</span>
                Run Acquisition
              </button>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  const filtered = timelineEventsData.filter((e) => {
    if (moduleFilter !== 'All' && e.module !== moduleFilter) return false;
    if (severityFilter !== 'All' && e.severity !== severityFilter) return false;
    if (search && !e.title.toLowerCase().includes(search.toLowerCase()) && !e.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <Layout>
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0" />
      <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full">
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none z-20">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">FORENSIC LAB WORKSPACE</h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Investigation Timeline</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Chronological reconstruction of all forensic events across the investigation.
              </p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">folder_special</span>
                <span className="font-medium text-on-surface">Case: 2023-AF-0912</span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 flex flex-col overflow-hidden min-h-0 p-3 pb-0 z-10">
          {/* KPIs */}
          <div className="grid grid-cols-4 gap-3 mb-3 shrink-0">
            {timelineKpiData.map((item) => <KPICard key={item.id} {...item} />)}
          </div>

          {/* Main layout */}
          <div className="flex flex-1 overflow-hidden min-h-0 gap-3 pb-3">
            {/* Timeline feed */}
            <div className="flex-1 flex flex-col border border-outline-variant rounded-lg bg-surface overflow-hidden min-w-0">
              {/* Filter bar */}
              <div className="flex items-center gap-2 p-3 border-b border-outline-variant bg-surface-container-lowest shrink-0">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search events..."
                  className="flex-1 bg-surface border border-outline-variant rounded-lg px-3 py-1.5 text-xs text-on-surface placeholder-on-surface-variant outline-none focus:border-primary"
                />
                <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)}
                  className="bg-surface border border-outline-variant rounded-lg px-2 py-1.5 text-xs text-on-surface outline-none">
                  {timelineModules.map((m) => <option key={m}>{m}</option>)}
                </select>
                <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}
                  className="bg-surface border border-outline-variant rounded-lg px-2 py-1.5 text-xs text-on-surface outline-none">
                  {timelineSeverities.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              {/* Events */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="relative">
                  {/* Vertical line */}
                  <div className="absolute left-3 top-0 bottom-0 w-px bg-outline-variant" />
                  <div className="space-y-4 pl-8">
                    {filtered.map((event) => {
                      const cfg = severityConfig[event.severity] || severityConfig.info;
                      return (
                        <div key={event.id} className="relative">
                          {/* Dot */}
                          <div className={`absolute -left-[21px] top-3 w-2.5 h-2.5 rounded-full border-2 border-surface ${cfg.dot}`} />
                          <div className={`p-3 rounded-lg border ${cfg.border} ${cfg.bg}`}>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className={`text-xs font-semibold ${cfg.color}`}>{event.title}</div>
                                <div className="text-[10px] text-on-surface-variant mt-0.5">{event.description}</div>
                              </div>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase shrink-0 ${cfg.color} ${cfg.bg} border ${cfg.border}`}>
                                {event.severity}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 mt-2 text-[9px] text-on-surface-variant">
                              <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[11px]">schedule</span>
                                {new Date(event.timestamp).toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[11px]">person</span>
                                {event.investigator}
                              </span>
                              <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[11px]">apps</span>
                                {event.module}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right panel: charts */}
            <div className="w-72 flex flex-col gap-3 shrink-0">
              <div className="border border-outline-variant rounded-lg bg-surface p-3">
                <div className="text-xs font-semibold text-on-surface mb-3">Activity by Hour</div>
                <ResponsiveContainer width="100%" height={120}>
                  <BarChart data={activityByHourData}>
                    <XAxis dataKey="hour" tick={{ fontSize: 9 }} />
                    <YAxis tick={{ fontSize: 9 }} />
                    <Tooltip contentStyle={{ fontSize: 10 }} />
                    <Bar dataKey="events" fill="#2563eb" radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="border border-outline-variant rounded-lg bg-surface p-3 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-on-surface mb-3">Event Distribution</div>
                <div className="flex-1 min-h-[120px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={eventDistributionData} cx="50%" cy="50%" innerRadius={30} outerRadius={50} dataKey="value">
                        {eventDistributionData.map((entry, idx) => <Cell key={idx} fill={entry.fill} />)}
                      </Pie>
                      <Tooltip contentStyle={{ fontSize: 10 }} />
                      <Legend wrapperStyle={{ fontSize: 9 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="border border-outline-variant rounded-lg bg-surface p-3 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-on-surface mb-3">Investigator Activity</div>
                <div className="flex-1 min-h-[120px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={investigatorActivityData} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ fontSize: 10 }} />
                      <Bar dataKey="events" fill="#10b981" radius={[0,2,2,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Timeline;
