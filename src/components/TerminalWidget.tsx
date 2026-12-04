import React, { useState } from 'react';
import { Copy, Check, Terminal, Cpu, Activity } from 'lucide-react';

interface TerminalWidgetProps {
  title?: string;
  disassembly?: string;
  telemetry?: string[];
  packetFlow?: { protocol: string; direction: string; payload: string }[];
  className?: string;
}

export const TerminalWidget: React.FC<TerminalWidgetProps> = ({
  title = 'TERMINAL // TELEMETRY_STREAM',
  disassembly,
  telemetry = [],
  packetFlow,
  className = '',
}) => {
  const [activeTab, setActiveTab] = useState<'disasm' | 'telemetry' | 'packets'>(
    disassembly ? 'disasm' : 'telemetry'
  );
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy =
      activeTab === 'disasm'
        ? disassembly || ''
        : activeTab === 'telemetry'
        ? telemetry.join('\n')
        : (packetFlow || []).map((p) => `[${p.protocol}] ${p.direction} -> ${p.payload}`).join('\n');

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`rounded-lg bg-[#0a0d16] border border-[rgba(255,42,75,0.25)] shadow-xl overflow-hidden font-mono text-xs ${className}`}
    >
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#0e1322] border-b border-[rgba(255,42,75,0.15)] select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--red)] opacity-80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--amber)] opacity-80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--green)] opacity-80" />
          </div>
          <span className="text-[11px] text-[var(--mute)] ml-1 font-semibold tracking-wider flex items-center gap-1">
            <Terminal size={12} className="text-[var(--red)]" />
            {title}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {disassembly && (
            <button
              onClick={() => setActiveTab('disasm')}
              className={`px-2 py-0.5 rounded text-[10px] tracking-wider transition-colors ${
                activeTab === 'disasm'
                  ? 'bg-[var(--red)] text-white font-bold'
                  : 'text-[var(--mute)] hover:text-[var(--ink)]'
              }`}
            >
              <Cpu size={10} className="inline mr-1" />
              ASM/C
            </button>
          )}

          {telemetry.length > 0 && (
            <button
              onClick={() => setActiveTab('telemetry')}
              className={`px-2 py-0.5 rounded text-[10px] tracking-wider transition-colors ${
                activeTab === 'telemetry'
                  ? 'bg-[var(--red)] text-white font-bold'
                  : 'text-[var(--mute)] hover:text-[var(--ink)]'
              }`}
            >
              <Activity size={10} className="inline mr-1" />
              TELEMETRY
            </button>
          )}

          {packetFlow && packetFlow.length > 0 && (
            <button
              onClick={() => setActiveTab('packets')}
              className={`px-2 py-0.5 rounded text-[10px] tracking-wider transition-colors ${
                activeTab === 'packets'
                  ? 'bg-[var(--red)] text-white font-bold'
                  : 'text-[var(--mute)] hover:text-[var(--ink)]'
              }`}
            >
              PACKETS
            </button>
          )}

          <button
            onClick={handleCopy}
            title="Copy buffer"
            className="p-1 rounded text-[var(--mute)] hover:text-[var(--ink)] hover:bg-[rgba(255,42,75,0.15)] transition-colors ml-1"
          >
            {copied ? <Check size={12} className="text-[var(--green)]" /> : <Copy size={12} />}
          </button>
        </div>
      </div>

      {/* Terminal Viewport */}
      <div className="p-3.5 max-h-56 overflow-y-auto leading-relaxed select-text space-y-1">
        {activeTab === 'disasm' && disassembly && (
          <pre className="text-[11px] text-[#86e1fc] whitespace-pre-wrap font-mono">
            {disassembly}
          </pre>
        )}

        {activeTab === 'telemetry' && (
          <div className="space-y-1 font-mono text-[11px]">
            {telemetry.map((line, idx) => {
              const isAlert = line.includes('[ALERT]') || line.includes('[KILL]') || line.includes('[!]');
              const isSuccess = line.includes('[SUCCESS]') || line.includes('[+]');
              return (
                <div
                  key={idx}
                  className={`flex items-start gap-2 ${
                    isAlert
                      ? 'text-[var(--red)] font-semibold'
                      : isSuccess
                      ? 'text-[var(--green)]'
                      : 'text-[#94a3b8]'
                  }`}
                >
                  <span className="text-[var(--mute)] opacity-50 select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{line}</span>
                </div>
              );
            })}
            <div className="flex items-center gap-1.5 text-[var(--red)] pt-1">
              <span>root@0xumar-implant:~#</span>
              <span className="w-1.5 h-3.5 bg-[var(--red)] animate-pulse" />
            </div>
          </div>
        )}

        {activeTab === 'packets' && packetFlow && (
          <div className="space-y-1.5 font-mono text-[11px]">
            {packetFlow.map((pkt, idx) => (
              <div
                key={idx}
                className="p-2 rounded bg-[rgba(255,42,75,0.05)] border border-[rgba(255,42,75,0.12)]"
              >
                <div className="flex items-center justify-between text-[10px] text-[var(--mute)] mb-0.5">
                  <span className="text-[var(--amber)] font-bold">{pkt.protocol}</span>
                  <span className="text-[var(--red)]">{pkt.direction}</span>
                </div>
                <div className="text-[var(--ink)] break-all">{pkt.payload}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
