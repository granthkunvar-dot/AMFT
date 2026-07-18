import React, { useState, useEffect } from 'react';

const IntegrityCenter = ({ isOpen, onClose }) => {
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      // Simulate API call to /api/v1/hash/bulk-report
      setTimeout(() => {
        setReport({
          total_files: 5,
          verified: 2,
          modified: 1,
          unknown: 1,
          failed: 1,
          results: [
            { file_path: "/evidence/raw/image01.jpg", status: "VERIFIED", expected_hash: "a1b2c3d4", algorithm: "sha256" },
            { file_path: "/evidence/raw/video_05.mp4", status: "VERIFIED", expected_hash: "f9e8d7c6", algorithm: "sha256" },
            { file_path: "/evidence/raw/contacts.db", status: "MODIFIED", expected_hash: "11223344", actual_hash: "99887766", algorithm: "sha256" },
            { file_path: "/evidence/raw/deleted_chat.db", status: "UNKNOWN", expected_hash: "55667788", algorithm: "sha256" },
            { file_path: "/evidence/raw/corrupted_image.png", status: "FAILED", expected_hash: "aabbccdd", algorithm: "sha256" },
          ]
        });
        setLoading(false);
      }, 1000);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const statusConfig = {
    VERIFIED: "text-secondary bg-secondary/10",
    MODIFIED: "text-error bg-error/10",
    UNKNOWN: "text-[#F59E0B] bg-[#F59E0B]/10",
    FAILED: "text-on-surface-variant bg-surface-variant",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-4xl bg-surface rounded-xl shadow-2xl flex flex-col max-h-[80vh] overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-outline-variant bg-surface-container-lowest">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-3xl text-secondary">verified_user</span>
            <div>
              <h2 className="text-lg font-bold text-on-surface leading-tight">Integrity Center</h2>
              <p className="text-xs text-on-surface-variant">Cryptographic evidence verification (SHA-256)</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surface-variant rounded-full text-on-surface-variant transition-colors">
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col min-h-0 bg-surface">
          {loading ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-on-surface-variant">
              <span className="material-symbols-outlined text-5xl mb-4 animate-pulse text-primary">fingerprint</span>
              <p className="text-sm font-medium animate-pulse">Running full manifest hash verification...</p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col min-h-0">
              {/* Summary Bar */}
              <div className="flex justify-around items-center p-4 border-b border-outline-variant bg-surface-container">
                <div className="text-center">
                  <div className="text-2xl font-bold text-on-surface">{report.total_files}</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Total</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">{report.verified}</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Verified</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-error">{report.modified}</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Modified</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#F59E0B]">{report.unknown}</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Unknown</div>
                </div>
              </div>

              {/* Table */}
              <div className="flex-1 overflow-y-auto p-4">
                <table className="w-full text-xs">
                  <thead className="sticky top-0 bg-surface border-b border-outline-variant">
                    <tr>
                      <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Status</th>
                      <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">File Path</th>
                      <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Algorithm</th>
                      <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Expected Hash</th>
                      <th className="text-left px-3 py-2 font-semibold text-on-surface-variant">Actual Hash</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.results.map((r, i) => (
                      <tr key={i} className="border-b border-outline-variant/40 hover:bg-surface-variant/30">
                        <td className="px-3 py-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${statusConfig[r.status]}`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="px-3 py-2 font-mono text-on-surface">{r.file_path}</td>
                        <td className="px-3 py-2 font-mono text-on-surface-variant uppercase">{r.algorithm}</td>
                        <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant truncate max-w-[100px]">{r.expected_hash}</td>
                        <td className="px-3 py-2 font-mono text-[10px] text-on-surface-variant truncate max-w-[100px]">
                          {r.actual_hash || "N/A"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default IntegrityCenter;
