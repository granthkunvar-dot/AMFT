import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import CaseFilters from '../components/case/CaseFilters';
import CaseToolbar from '../components/case/CaseToolbar';
import CaseTable from '../components/case/CaseTable';
import Pagination from '../components/case/Pagination';
import CaseDetailsPanel from '../components/case/CaseDetailsPanel';
import { caseApi } from '../api/caseApi';
import { useNotification } from '../context/NotificationContext';
import { useInvestigation } from '../context/InvestigationContext';

const priorityWeight = { Critical: 4, High: 3, Medium: 2, Low: 1 };

const CaseManagement = () => {
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const { setActiveCase, activeCase } = useInvestigation();
  const [data, setData] = useState({ cases: [], globalTimelineActivityData: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cases, setCases] = useState([]);
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [checkedCaseIds, setCheckedCaseIds] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortKey, setSortKey] = useState('id');
  const [currentPage, setCurrentPage] = useState(1);
  const entriesPerPage = 5;
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newCase, setNewCase] = useState({
    id: '',
    name: '',
    investigator: 'J. Doe',
    device: 'Pixel 6 Pro',
    priority: 'High'
  });

  // Selected case object lookup
  const selectedCase = useMemo(() => {
    return cases.find((c) => c.id === selectedCaseId) || null;
  }, [cases, selectedCaseId]);

  const fetchCasesData = async (retryCount = 0) => {
    try {
      setLoading(true);
      setError(null);
      const result = await caseApi.getCases();
      setData(result);
      setCases(result.cases);
      if (result.cases.length > 0) {
        setSelectedCaseId(result.cases[0].id);
      }
    } catch (err) {
      console.error("FastAPI cases fetch failed in CaseManagement:", err);
      setError(err.message || 'Failed to load cases data');
      if (retryCount < 3) {
        const nextDelay = Math.pow(2, retryCount) * 1000;
        showNotification(`Connection lost. Retrying in ${nextDelay / 1000}s...`, "warning");
        setTimeout(() => {
          fetchCasesData(retryCount + 1);
        }, nextDelay);
      } else {
        showNotification("Failed to fetch cases list. Running in offline mode.", "error");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCasesData();
  }, []);

  // Calculate filter counts for the status chips
  const filterCounts = useMemo(() => {
    const counts = { All: cases.length, Collection: 0, Analysis: 0, Reporting: 0, Archived: 0 };
    cases.forEach((c) => {
      const status = c.status;
      if (counts[status] !== undefined) {
        counts[status]++;
      } else if (status === 'Active') {
        counts['Analysis']++; // map Active to Analysis/Collection for counting if needed, but in our data statuses are Collection, Analysis, Reporting, Archived
      }
    });
    return counts;
  }, [cases]);

  // Filtering, Searching, and Sorting pipeline
  const processedCases = useMemo(() => {
    let result = [...cases];

    // 1. Status Filter
    if (activeFilter !== 'All') {
      result = result.filter((c) => c.status === activeFilter);
    }

    // 2. Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (c) =>
          c.id.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q) ||
          c.investigator.toLowerCase().includes(q) ||
          c.device.toLowerCase().includes(q)
      );
    }

    // 3. Sorting
    result.sort((a, b) => {
      if (sortKey === 'id') {
        return a.id.localeCompare(b.id);
      } else if (sortKey === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortKey === 'priority') {
        return (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0);
      } else if (sortKey === 'investigator') {
        return a.investigator.localeCompare(b.investigator);
      } else if (sortKey === 'evidenceCount') {
        // Parse numbers like "24.5K", "112K", "4,521", "1.2M"
        const parseCount = (str) => {
          let num = parseFloat(str.replace(/,/g, ''));
          if (str.includes('K')) num *= 1000;
          if (str.includes('M')) num *= 1000000;
          return num;
        };
        return parseCount(b.evidenceCount) - parseCount(a.evidenceCount);
      } else if (sortKey === 'date') {
        // Sort by date/time (string mock)
        return b.modified.localeCompare(a.modified);
      }
      return 0;
    });

    return result;
  }, [cases, searchQuery, activeFilter, sortKey]);

  // Pagination Slice
  const paginatedCases = useMemo(() => {
    const startIndex = (currentPage - 1) * entriesPerPage;
    return processedCases.slice(startIndex, startIndex + entriesPerPage);
  }, [processedCases, currentPage]);

  // Handlers
  const handleSelectCase = (caseItem) => {
    setSelectedCaseId(caseItem.id);
  };

  const handleCheckToggle = (id) => {
    setCheckedCaseIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCheckAllToggle = () => {
    const allCurrentIds = paginatedCases.map((c) => c.id);
    const isAllChecked = allCurrentIds.every((id) => checkedCaseIds.includes(id));
    if (isAllChecked) {
      setCheckedCaseIds((prev) => prev.filter((id) => !allCurrentIds.includes(id)));
    } else {
      setCheckedCaseIds((prev) => [...new Set([...prev, ...allCurrentIds])]);
    }
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1); // reset to page 1 on filter
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1); // reset to page 1 on search
  };

  const handleArchiveSelected = () => {
    setCases((prev) =>
      prev.map((c) => (checkedCaseIds.includes(c.id) ? { ...c, status: 'Archived' } : c))
    );
    showNotification(`Archived ${checkedCaseIds.length} cases`, "success");
    setCheckedCaseIds([]);
  };

  const handleExportSelected = () => {
    showNotification(`Exporting case data for: ${checkedCaseIds.join(', ')}`, "info");
  };

  const handleSetActive = (caseItem) => {
    setActiveCase(caseItem);
    showNotification(`Investigation loaded: ${caseItem.name}`, 'success');
    const hasEvidence = caseItem.evidenceCount && caseItem.evidenceCount !== '0' && caseItem.evidenceCount !== '0 MB' && caseItem.evidenceCount !== '—';
    if (hasEvidence) {
      navigate('/dashboard');
    } else {
      navigate('/acquisition');
    }
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!newCase.id || !newCase.name) {
      showNotification("Case ID and Case Name are required", "error");
      return;
    }
    try {
      setLoading(true);
      await caseApi.createCase(newCase);
      showNotification("Forensic Case created successfully!", "success");
      setIsCreateOpen(false);
      // reload cases list
      await fetchCasesData();
      // automatically activate the newly created case
      const createdRecord = {
        id: newCase.id,
        name: newCase.name,
        investigator: newCase.investigator,
        device: newCase.device,
        priority: newCase.priority,
        evidenceCount: '0'
      };
      handleSetActive(createdRecord);
    } catch (err) {
      console.error(err);
      showNotification(err.response?.data?.detail || "Failed to create new case", "error");
    } finally {
      setLoading(false);
    }
  };

  if (loading && cases.length === 0) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center bg-surface-bright/90">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  // Define connection error card inside layout if error exists
  const InlineConnectionError = () => (
    <div className="mb-4 bg-error/5 border border-error/25 rounded-xl p-4 flex items-center gap-3">
      <span className="material-symbols-outlined text-error text-2xl shrink-0">cloud_off</span>
      <div className="flex-1 min-w-0">
        <h3 className="text-xs font-bold text-on-surface">Offline Mode: Cannot sync with forensic server</h3>
        <p className="text-[10px] text-on-surface-variant leading-normal">
          Could not fetch case manifests from backend. Showing cached cases. Click Retry to attempt reconnecting.
        </p>
      </div>
      <button
        onClick={() => fetchCasesData()}
        className="shrink-0 px-2.5 py-1 bg-error text-on-error rounded-lg text-[10px] font-semibold hover:opacity-90"
      >
        Retry
      </button>
    </div>
  );

  return (
    <Layout>
      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0"></div>
      
      <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full">
        {/* Header & Toolbar Section */}
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none">
          <div className="flex justify-between items-end mb-2">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">
                ACTIVE FORENSIC WORKSPACE
              </h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Case Management</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Manage investigations, investigators and digital evidence.
              </p>
            </div>
            
            {/* Global Actions */}
            <div className="flex gap-2">
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">folder</span>
                <span className="font-medium text-on-surface">Case: 2023-AF-0912</span>
                <span className="material-symbols-outlined text-outline cursor-pointer hover:text-on-surface text-[14px]">
                  expand_more
                </span>
              </div>
              <div className="flex items-center gap-1.5 border border-outline-variant rounded-lg px-2.5 py-1 bg-surface text-xs">
                <span className="material-symbols-outlined text-outline text-[16px]">person</span>
                <span className="font-medium text-on-surface">Investigator: J. Doe</span>
              </div>
              
              <div className="flex items-center gap-2 border-l border-outline-variant pl-2 ml-1">
                <button className="relative p-1.5 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors">
                  <span className="material-symbols-outlined text-[20px]">notifications</span>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
                </button>
                <button className="p-1.5 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors">
                  <span className="material-symbols-outlined text-[20px]">settings</span>
                </button>
                <div className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs shadow-sm border border-outline-variant">
                  J
                </div>
              </div>
            </div>
          </div>
          
          {/* Toolbar */}
          <CaseToolbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            sortKey={sortKey}
            onSortChange={setSortKey}
            onArchiveSelected={handleArchiveSelected}
            onExportSelected={handleExportSelected}
            selectedCount={checkedCaseIds.length}
            onCreateClick={() => setIsCreateOpen(true)}
          />
        </header>

        {/* Main Workspace Split View */}
        <div className="flex flex-1 overflow-hidden min-h-0">
          {/* Left Pane: Data Table & Global Timeline */}
          <div className="flex-1 flex flex-col p-4 pr-sm overflow-hidden min-h-0">
            {error && <InlineConnectionError />}
            {/* Filter chips above table */}
            <CaseFilters
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
              filterCounts={filterCounts}
            />

            {/* Table wrapper */}
            <div className="flex-1 flex flex-col min-h-0">
              <CaseTable
                cases={paginatedCases}
                selectedCaseId={selectedCaseId}
                onSelectCase={handleSelectCase}
                checkedCaseIds={checkedCaseIds}
                onCheckToggle={handleCheckToggle}
                onCheckAllToggle={handleCheckAllToggle}
              />
              
              {/* Pagination footer */}
              <Pagination
                totalEntries={processedCases.length}
                entriesPerPage={entriesPerPage}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            </div>

            {/* Bottom Timeline Panel */}
            <div className="mt-2 h-36 bg-surface-container-lowest rounded-xl border border-outline-variant soft-shadow flex flex-col overflow-hidden shrink-0">
              <div className="px-md py-1.5 border-b border-outline-variant bg-surface-container-low shrink-0">
                <h3 className="font-headline-sm text-xs font-semibold text-on-surface flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">history</span> Recent Global Activity
                </h3>
              </div>
              <div className="flex-1 p-3 overflow-x-auto overflow-y-hidden min-h-0 flex items-center">
                <div className="flex items-center h-full space-x-4 px-2 min-w-max relative w-full">
                  {/* Timeline Line */}
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-outline-variant -translate-y-1/2 z-0"></div>
                  
                  {/* Timeline Nodes */}
                  {(data?.globalTimelineActivityData || []).map((node) => {
                    let nodeColor = 'bg-primary';
                    if (node.type === 'secondary') nodeColor = 'bg-secondary';
                    else if (node.type === 'tertiary') nodeColor = 'bg-tertiary-container';
                    
                    return (
                      <div key={node.id} className="relative z-10 flex flex-col items-center group cursor-default">
                        <div className={`w-2.5 h-2.5 rounded-full ${nodeColor} border-2 border-white shadow-sm mb-1`}></div>
                        <div className="bg-surface border border-outline-variant rounded p-1.5 text-[10px] w-36">
                          <div className="font-semibold text-on-surface truncate">{node.title}</div>
                          <div className="text-outline font-code-sm text-[9px]">{node.caseId} | {node.time}</div>
                          <div className="text-on-surface-variant truncate">{node.investigator}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Pane: Detail View */}
          <CaseDetailsPanel
            caseItem={selectedCase}
            onSetActive={handleSetActive}
            activeCaseId={activeCase?.id}
          />
        </div>
      </main>
      {isCreateOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-outline-variant rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col">
            <header className="px-5 py-4 border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
              <h2 className="text-sm font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[20px]">add_circle</span>
                Create Forensic Case
              </h2>
              <button onClick={() => setIsCreateOpen(false)} className="text-outline hover:text-on-surface transition-colors">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </header>
            <form onSubmit={handleCreateSubmit} className="p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Case ID</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AUDIT-9999"
                  value={newCase.id}
                  onChange={(e) => setNewCase(prev => ({ ...prev, id: e.target.value }))}
                  className="px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest text-xs text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Case Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Audit Case"
                  value={newCase.name}
                  onChange={(e) => setNewCase(prev => ({ ...prev, name: e.target.value }))}
                  className="px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest text-xs text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Investigator</label>
                <input
                  type="text"
                  required
                  value={newCase.investigator}
                  onChange={(e) => setNewCase(prev => ({ ...prev, investigator: e.target.value }))}
                  className="px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest text-xs text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Device Info / Model</label>
                <input
                  type="text"
                  required
                  value={newCase.device}
                  onChange={(e) => setNewCase(prev => ({ ...prev, device: e.target.value }))}
                  className="px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest text-xs text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-on-surface-variant">Priority</label>
                <select
                  value={newCase.priority}
                  onChange={(e) => setNewCase(prev => ({ ...prev, priority: e.target.value }))}
                  className="px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest text-xs text-on-surface outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                >
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <footer className="mt-2 border-t border-outline-variant/60 pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 border border-outline-variant rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-on-primary rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[14px]">save</span>
                  Save Case
                </button>
              </footer>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default CaseManagement;
