import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { sidebarMenuData, systemStatusData } from '../../data/dashboardData';
import StatusCard from './StatusCard';
import { useInvestigation } from '../../context/InvestigationContext';
import { useNotification } from '../../context/NotificationContext';

/**
 * Modules that require an active investigation to be loaded.
 * Case Management, Settings, Audit Logs, and the Hub itself are always accessible.
 */
const GATED_MODULES = new Set([
  'Dashboard',
  'Device Acquisition',
  'Evidence Explorer',
  'Browser Analysis',
  'Media Analysis',
  'APK Analysis',
  'Digital Profiling',
  'Recovery Engine',
  'Timeline',
  'Reports',
]);

const ROUTE_MAP = {
  'Dashboard': '/dashboard',
  'Case Management': '/cases',
  'Device Acquisition': '/acquisition',
  'Evidence Explorer': '/explorer',
  'Browser Analysis': '/browser',
  'Media Analysis': '/media',
  'APK Analysis': '/apk',
  'Digital Profiling': '/profiling',
  'Recovery Engine': '/recovery',
  'Timeline': '/timeline',
  'Reports': '/reports',
  'Audit Logs': '/audit',
  'Settings': '/settings',
};

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isCaseLoaded, activeCase, evidenceStats } = useInvestigation();
  const { showNotification } = useNotification();

  const getModuleState = (title) => {
    if (!isCaseLoaded) {
      return { status: 'Locked', message: 'Waiting for Case', isGated: true };
    }

    if (title === 'Case Management' || title === 'Settings' || title === 'Audit Logs') {
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'Device Acquisition') {
      return { status: 'Available', message: 'Available', isGated: false };
    }

    // Gated modules
    if (title === 'Dashboard') {
      if (!evidenceStats.processingComplete) {
        return {
          status: 'Locked',
          message: evidenceStats.state === 'WAITING_FOR_EVIDENCE' ? 'Waiting for Evidence' : 'Waiting for Processing',
          isGated: true
        };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'Evidence Explorer') {
      if (evidenceStats.evidenceCount === 0) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'Browser Analysis') {
      if (evidenceStats.evidenceCount === 0) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      if (!evidenceStats.hasChrome) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'Media Analysis') {
      if (evidenceStats.evidenceCount === 0) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      if (!evidenceStats.hasMedia) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'APK Analysis') {
      if (evidenceStats.evidenceCount === 0) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      if (!evidenceStats.hasApk) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'Recovery Engine') {
      if (evidenceStats.evidenceCount === 0) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'Timeline') {
      if (evidenceStats.evidenceCount === 0) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      if (!evidenceStats.hasTimeline) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'Reports') {
      if (!evidenceStats.processingComplete) {
        return { status: 'Locked', message: 'Waiting for Processing', isGated: true };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    if (title === 'Digital Profiling') {
      if (!evidenceStats.hasTakeout) {
        return { status: 'Locked', message: 'Waiting for Evidence', isGated: true };
      }
      return { status: 'Available', message: 'Available', isGated: false };
    }

    return { status: 'Available', message: 'Available', isGated: false };
  };

  const handleNavClick = (e, item, to, mState) => {
    if (mState.isGated) {
      e.preventDefault();
      showNotification(`${mState.message} - cannot open ${item.title}`, 'warning');
      if (!isCaseLoaded) {
        navigate('/hub');
      } else if (evidenceStats.state === 'WAITING_FOR_EVIDENCE') {
        navigate('/acquisition');
      } else if (evidenceStats.state === 'ACQUIRING' || evidenceStats.state === 'PROCESSING') {
        navigate('/processing');
      }
    }
  };

  const getBadgeClass = (msg) => {
    if (msg === 'Available') return 'text-secondary border-secondary/20 bg-secondary/5';
    if (msg === 'Waiting for Evidence') return 'text-[#F59E0B] border-[#F59E0B]/20 bg-[#F59E0B]/5';
    if (msg === 'Waiting for Processing') return 'text-[#8B5CF6] border-[#8B5CF6]/20 bg-[#8B5CF6]/5';
    return 'text-outline border-outline-variant bg-surface';
  };

  return (
    <aside className="docked h-full w-[220px] border-r border-outline-variant bg-surface flex flex-col py-4 shrink-0 overflow-y-auto">
      {/* Active Case Badge */}
      <div className="px-4 mb-4">
        <div className="flex items-center justify-between bg-surface-container rounded-lg p-3 border border-outline-variant">
          <div className="flex items-center gap-2 min-w-0">
            <span className={`material-symbols-outlined text-[18px] ${isCaseLoaded ? 'text-secondary' : 'text-on-surface-variant'}`}>
              {isCaseLoaded ? 'folder_open' : 'shield'}
            </span>
            <div className="flex flex-col min-w-0">
              {isCaseLoaded ? (
                <>
                  <span className="text-body-md font-body-md font-semibold text-on-surface leading-tight text-xs truncate">
                    {activeCase.name}
                  </span>
                  <span className="text-[10px] text-on-surface-variant font-mono truncate">
                    {activeCase.id}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-body-md font-body-md font-semibold text-on-surface leading-tight">Forensic Suite</span>
                  <span className="text-[10px] text-on-surface-variant">v 4.2.1 - Stable</span>
                </>
              )}
            </div>
          </div>
          <div className={`w-2 h-2 rounded-full shrink-0 ${isCaseLoaded ? 'bg-secondary' : 'bg-outline'}`} />
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {sidebarMenuData.map((item, idx) => {
          const to = ROUTE_MAP[item.title] || '#';
          const isActive = location.pathname === to || (to === '/hub' && location.pathname === '/');
          const mState = getModuleState(item.title);
          const isGated = mState.isGated;

          return (
            <Link
              key={idx}
              to={isGated ? '#' : to}
              onClick={(e) => handleNavClick(e, item, to, mState)}
              className={
                isActive
                  ? 'flex items-center gap-2 bg-primary-container text-on-primary-container font-semibold rounded-lg px-3 py-2.5 active text-xs'
                  : isGated
                    ? 'flex items-center gap-2 text-on-surface-variant/40 rounded-lg px-3 py-2.5 transition-colors cursor-pointer text-xs'
                    : 'flex items-center gap-2 text-on-surface-variant hover:bg-surface-container-highest rounded-lg px-3 py-2.5 transition-colors text-xs'
              }
            >
              <span
                className="material-symbols-outlined text-[18px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className="flex-1 truncate">{item.title}</span>
              {isCaseLoaded && (
                <span className={`text-[8px] uppercase tracking-wider font-semibold border rounded px-1 shrink-0 ${getBadgeClass(mState.message)}`}>
                  {mState.message === 'Available' ? 'Ready' : mState.message.includes('Evidence') ? 'No Evid.' : 'No Proc.'}
                </span>
              )}
              {!isCaseLoaded && GATED_MODULES.has(item.title) && (
                <span className="material-symbols-outlined text-[12px] text-outline shrink-0">lock</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="px-4 mt-auto pt-4 border-t border-outline-variant space-y-2">
        {/* Hub shortcut when case is loaded */}
        {isCaseLoaded && (
          <Link
            to="/hub"
            className={
              location.pathname === '/hub'
                ? 'flex items-center gap-3 bg-primary-container text-on-primary-container font-semibold rounded-lg px-4 py-2.5 text-sm'
                : 'flex items-center gap-3 text-on-surface-variant hover:bg-surface-container-highest rounded-lg px-4 py-2.5 transition-colors text-sm'
            }
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            <span>Investigation Hub</span>
          </Link>
        )}
        <div className="text-label-caps font-label-caps text-on-surface-variant mb-2">System Status</div>
        {systemStatusData.map((status, idx) => (
          <StatusCard key={idx} title={status.title} />
        ))}
        <div className="text-xs text-on-surface-variant mt-4 opacity-70">
          © 2024 AMFT
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
