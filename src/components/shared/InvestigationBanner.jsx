import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInvestigation } from '../../context/InvestigationContext';

const STATE_CONFIG = {
  WAITING_FOR_EVIDENCE: {
    bg: 'bg-[#F59E0B]/10 border-[#F59E0B]/30',
    text: 'text-[#92400E]',
    dot: 'bg-[#F59E0B]',
    icon: 'warning',
    iconColor: 'text-[#F59E0B]',
    label: 'Waiting for Evidence',
    desc: 'Connect a device or import an evidence source to begin forensic analysis.',
    action: { label: 'Acquire Evidence', route: '/acquisition' },
  },
  ACQUIRING: {
    bg: 'bg-primary/8 border-primary/30',
    text: 'text-primary',
    dot: 'bg-primary animate-pulse',
    icon: 'download',
    iconColor: 'text-primary',
    label: 'Acquiring Evidence',
    desc: 'Extraction is in progress. Do not disconnect the device.',
    action: { label: 'View Progress', route: '/processing' },
  },
  PROCESSING: {
    bg: 'bg-[#8B5CF6]/8 border-[#8B5CF6]/30',
    text: 'text-[#8B5CF6]',
    dot: 'bg-[#8B5CF6] animate-pulse',
    icon: 'sync',
    iconColor: 'text-[#8B5CF6]',
    label: 'Processing Evidence',
    desc: 'Building forensic index and populating evidence database.',
    action: { label: 'View Processing', route: '/processing' },
  },
  READY: {
    bg: 'bg-secondary/8 border-secondary/30',
    text: 'text-secondary',
    dot: 'bg-secondary',
    icon: 'check_circle',
    iconColor: 'text-secondary',
    label: 'Investigation Ready',
    desc: 'All evidence processed. Analysis modules are unlocked.',
    action: null,
    autoDismiss: 5000,
  },
  FAILED: {
    bg: 'bg-error/8 border-error/30',
    text: 'text-error',
    dot: 'bg-error',
    icon: 'error',
    iconColor: 'text-error',
    label: 'Acquisition Failed',
    desc: 'The acquisition process encountered an error. Retry or import evidence manually.',
    action: { label: 'Retry', route: '/acquisition' },
  },
};

const InvestigationBanner = () => {
  const navigate = useNavigate();
  const { isCaseLoaded, investigationState, evidenceStats } = useInvestigation();
  const [dismissed, setDismissed] = useState(false);
  const [prevState, setPrevState] = useState(investigationState);

  // Reset dismissed when state changes
  useEffect(() => {
    if (investigationState !== prevState) {
      setDismissed(false);
      setPrevState(investigationState);
    }
  }, [investigationState, prevState]);

  // Auto-dismiss READY banner
  useEffect(() => {
    if (investigationState === 'READY') {
      const t = setTimeout(() => setDismissed(true), STATE_CONFIG.READY.autoDismiss);
      return () => clearTimeout(t);
    }
  }, [investigationState]);

  // Don't show if: no case, dismissed, or READY is auto-hidden
  if (!isCaseLoaded) return null;
  if (dismissed) return null;
  // Don't show READY banner after it auto-dismisses, and don't show at all if already processed
  if (investigationState === 'READY' && evidenceStats.processingComplete) {
    // Show briefly then auto-dismiss (handled above), but don't re-show on route change
  }

  const cfg = STATE_CONFIG[investigationState] || STATE_CONFIG.WAITING_FOR_EVIDENCE;

  return (
    <div className={`flex items-center gap-3 px-5 py-2 border-b text-xs ${cfg.bg} shrink-0`}>
      <span className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`} />
      <span className={`material-symbols-outlined text-[15px] shrink-0 ${cfg.iconColor}`}>{cfg.icon}</span>
      <span className={`font-bold shrink-0 ${cfg.text}`}>{cfg.label}</span>
      <span className="text-on-surface-variant flex-1">{cfg.desc}</span>
      {evidenceStats.processingStage && (investigationState === 'ACQUIRING' || investigationState === 'PROCESSING') && (
        <span className="font-mono text-[10px] text-on-surface-variant border border-outline-variant rounded px-1.5 py-0.5">
          {evidenceStats.processingStage}
        </span>
      )}
      {cfg.action && (
        <button
          onClick={() => navigate(cfg.action.route)}
          className={`shrink-0 px-2.5 py-1 rounded-lg border text-[10px] font-semibold transition-colors ${cfg.text} border-current hover:opacity-80`}
        >
          {cfg.action.label}
        </button>
      )}
      <button
        onClick={() => setDismissed(true)}
        className="shrink-0 text-on-surface-variant hover:text-on-surface transition-colors"
      >
        <span className="material-symbols-outlined text-[14px]">close</span>
      </button>
    </div>
  );
};

export default InvestigationBanner;
