import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import KPICard from '../components/shared/KPICard';
import { reportsKpiData, reportTemplates, reportHistoryData, chainOfCustodyData } from '../data/reportsData';
import { useNotification } from '../context/NotificationContext';
import { reportsApi } from '../api/reportsApi';

import { useNavigate } from 'react-router-dom';
import { useInvestigation } from '../context/InvestigationContext';

const Reports = () => {
  const navigate = useNavigate();
  const { activeCase, evidenceStats } = useInvestigation();
  const { showNotification } = useNotification();
  const [selectedTemplate, setSelectedTemplate] = useState('standard');
  const [activeTab, setActiveTab] = useState('generate');
  const [reportFormat, setReportFormat] = useState('HTML');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [reportContent, setReportContent] = useState(null);

  if (!evidenceStats.processingComplete) {
    return (
      <Layout>
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-30"></div>
        <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="material-symbols-outlined text-primary text-4xl">description</span>
            </div>
            <h2 className="text-lg font-bold text-on-surface mb-2">No reports generated.</h2>
            <p className="text-xs text-on-surface-variant mb-6">
              Forensic reports cannot be initialized or generated until the evidence acquisition and database indexing steps have successfully completed.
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

  const handleGenerate = async () => {
    setGenerating(true);
    setGenerated(false);
    setReportContent(null);
    
    // We send some mock case data for the extraction
    const mockCaseData = {
      investigator: "J. Doe",
      device_info: { model: "Pixel 6 Pro" },
      acquisition_summary: { method: "Logical extraction" },
      evidence: [
        { type: "Image" },
        { type: "Image" },
        { type: "Document" }
      ],
      seized_by: "J. Doe",
      seized_date: "2024-10-14"
    };

    try {
      const apiFormat = reportFormat.toLowerCase();
      const data = await reportsApi.generateReport(activeCase?.id || "23-AF-0912", apiFormat, mockCaseData);
      
      setReportContent(data);
      setGenerated(true);
      showNotification(`Forensic report (${reportFormat}) successfully generated & sealed`, "success");
    } catch (err) {
      console.error(err);
      showNotification("Failed to generate report from API", "error");
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!reportContent) return;
    
    let blob;
    let filename = `report_23-AF-0912.${reportFormat.toLowerCase()}`;
    
    if (reportFormat === 'PDF') {
      blob = reportContent; // already a blob
    } else if (reportFormat === 'JSON') {
      blob = new Blob([JSON.stringify(reportContent, null, 2)], { type: 'application/json' });
    } else if (reportFormat === 'CSV') {
      blob = new Blob([reportContent], { type: 'text/csv' });
    } else {
      blob = new Blob([reportContent], { type: 'text/html' });
    }

    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    showNotification(`Downloaded report file: ${filename}`, "success");
  };

  return (
    <Layout>
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0" />
      <main className="flex-1 flex flex-col z-10 relative overflow-hidden bg-surface-bright/90 backdrop-blur-sm h-full">
        <header className="px-4 py-3 border-b border-outline-variant bg-surface-container-lowest shadow-sm flex-none z-20">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-sm text-[10px] text-primary tracking-wider uppercase font-bold">FORENSIC LAB WORKSPACE</h2>
              <h1 className="font-display-lg text-lg font-bold text-on-surface">Reports</h1>
              <p className="font-body-md text-xs text-on-surface-variant mt-0.5">
                Generate court-ready forensic reports with cryptographic sealing and chain of custody.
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
            {reportsKpiData.map((item) => <KPICard key={item.id} {...item} />)}
          </div>

          <div className="flex flex-1 overflow-hidden min-h-0 gap-3 pb-3">
            {/* Left: Generate */}
            <div className="w-72 flex flex-col gap-3 shrink-0">
              {/* Template picker */}
              <div className="border border-outline-variant rounded-lg bg-surface p-3 flex-1 flex flex-col overflow-hidden">
                <div className="text-xs font-semibold text-on-surface mb-3">Report Templates</div>
                <div className="flex-1 overflow-y-auto space-y-2">
                  {reportTemplates.map((tmpl) => (
                    <button key={tmpl.id} onClick={() => setSelectedTemplate(tmpl.id)}
                      className={`w-full flex items-start gap-2 p-2.5 rounded-lg border text-left transition-colors ${
                        selectedTemplate === tmpl.id ? 'bg-primary/10 border-primary/30' : 'bg-surface-container border-outline-variant hover:bg-surface-variant'
                      }`}>
                      <span className={`material-symbols-outlined text-[18px] mt-0.5 ${selectedTemplate === tmpl.id ? 'text-primary' : 'text-outline'}`}>{tmpl.icon}</span>
                      <div>
                        <div className={`text-xs font-medium ${selectedTemplate === tmpl.id ? 'text-primary' : 'text-on-surface'}`}>{tmpl.label}</div>
                        <div className="text-[10px] text-on-surface-variant">{tmpl.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-3 space-y-2 shrink-0">
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <span>Format:</span>
                    {['HTML', 'JSON', 'PDF', 'CSV'].map((fmt) => (
                      <button 
                        key={fmt} 
                        onClick={() => setReportFormat(fmt)}
                        className={`px-1.5 py-0.5 border rounded text-[10px] transition-colors ${
                          reportFormat === fmt ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant hover:border-primary hover:text-primary'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                  <button onClick={handleGenerate} disabled={generating}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-on-primary rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60">
                    {generating ? (
                      <><span className="animate-spin material-symbols-outlined text-[16px]">progress_activity</span> Generating...</>
                    ) : (
                      <><span className="material-symbols-outlined text-[16px]">description</span> Generate Report</>
                    )}
                  </button>
                  {generated && (
                    <div className="flex items-center gap-2 text-xs text-secondary bg-secondary/10 border border-secondary/20 rounded-lg p-2">
                      <span className="material-symbols-outlined text-[14px]">verified</span>
                      Report generated & SHA-256 sealed
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: History + Chain of Custody */}
            <div className="flex-1 flex flex-col gap-3 min-w-0 overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-outline-variant shrink-0">
                {['generate', 'history', 'custody'].map((tab) => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 text-xs font-medium border-b-2 transition-colors ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant'}`}>
                    {tab === 'generate' ? 'Preview' : tab === 'history' ? 'Report History' : 'Chain of Custody'}
                  </button>
                ))}
              </div>
              <div className="flex-1 border border-outline-variant rounded-lg bg-surface overflow-hidden min-h-0">
                {activeTab === 'history' && (
                  <div className="overflow-y-auto h-full">
                    <table className="w-full text-xs">
                      <thead className="sticky top-0 bg-surface-container-lowest border-b border-outline-variant">
                        <tr>
                          {['ID', 'Name', 'Template', 'Format', 'Generated', 'Investigator', 'Hash', 'Status'].map((h) => (
                            <th key={h} className="text-left px-3 py-2 font-semibold text-on-surface-variant">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {reportHistoryData.map((r) => (
                          <tr key={r.id} className="border-b border-outline-variant/40 hover:bg-surface-variant/50">
                            <td className="px-3 py-2 font-mono text-primary">{r.id}</td>
                            <td className="px-3 py-2">{r.name}</td>
                            <td className="px-3 py-2 text-on-surface-variant">{r.template}</td>
                            <td className="px-3 py-2"><span className="px-1.5 py-0.5 bg-primary/10 text-primary text-[9px] font-semibold rounded">{r.format}</span></td>
                            <td className="px-3 py-2">{r.generatedAt}</td>
                            <td className="px-3 py-2">{r.investigator}</td>
                            <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant">{r.hash}</td>
                            <td className="px-3 py-2"><span className="px-1.5 py-0.5 bg-secondary/10 text-secondary text-[9px] font-semibold rounded">{r.status.toUpperCase()}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {activeTab === 'custody' && (
                  <div className="overflow-y-auto h-full p-4">
                    <div className="relative">
                      <div className="absolute left-3 top-0 bottom-0 w-px bg-outline-variant" />
                      <div className="space-y-4 pl-8">
                        {chainOfCustodyData.map((entry) => (
                          <div key={entry.id} className="relative">
                            <div className="absolute -left-[21px] top-2 w-2.5 h-2.5 rounded-full bg-primary border-2 border-surface" />
                            <div className="bg-surface-container border border-outline-variant rounded-lg p-3">
                              <div className="flex justify-between items-start">
                                <div className="text-xs font-semibold text-on-surface">{entry.action}</div>
                                <div className="text-[9px] text-on-surface-variant">{new Date(entry.timestamp).toLocaleString()}</div>
                              </div>
                              <div className="text-[10px] text-on-surface-variant mt-1">Handler: {entry.handler}</div>
                              <div className="text-[10px] text-on-surface-variant mt-0.5">{entry.notes}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                  {activeTab === 'generate' && (
                  reportContent ? (
                    <div className="flex flex-col h-full bg-surface-container-lowest">
                      <div className="p-3 border-b border-outline-variant bg-surface flex justify-between items-center shrink-0">
                        <span className="text-xs font-semibold text-on-surface">Report Sealing Preview ({reportFormat})</span>
                        <button 
                          onClick={handleDownload}
                          className="flex items-center gap-1 bg-secondary text-on-secondary px-3 py-1 rounded text-xs font-medium hover:bg-secondary/90 transition-colors"
                        >
                          <span className="material-symbols-outlined text-[14px]">download</span>
                          Download
                        </button>
                      </div>
                      <div className="flex-1 overflow-auto p-4 font-mono text-xs text-on-surface select-text">
                        {reportFormat === 'JSON' ? (
                          <pre className="whitespace-pre-wrap">{JSON.stringify(reportContent, null, 2)}</pre>
                        ) : reportFormat === 'CSV' ? (
                          <pre className="whitespace-pre-wrap bg-white text-black p-4 rounded shadow border border-outline-variant">{reportContent}</pre>
                        ) : reportFormat === 'PDF' ? (
                          <div className="flex flex-col items-center justify-center p-8 text-on-surface-variant text-center h-full">
                            <span className="material-symbols-outlined text-5xl text-primary mb-3">picture_as_pdf</span>
                            <span className="text-sm font-semibold">PDF Report Sealed Successfully</span>
                            <p className="text-xs text-outline mt-1 max-w-sm">Binary PDF document generated in memory using standard layouts. Click Download to save to local disk.</p>
                          </div>
                        ) : (
                          <div dangerouslySetInnerHTML={{ __html: reportContent }} className="p-4 bg-white text-black rounded shadow" />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full text-on-surface-variant">
                      <div className="text-center">
                        <span className="material-symbols-outlined text-4xl mb-2 block">article</span>
                        <p className="text-sm">Select a template and click Generate Report</p>
                        <p className="text-xs mt-1">Report preview will appear here</p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default Reports;
