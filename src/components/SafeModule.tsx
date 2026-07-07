import React from 'react';
import { Coins, CheckCircle, AlertTriangle } from 'lucide-react';

interface SafeModuleProps {
  startingSafe: number;
  setStartingSafe: (val: number) => void;
  endingLog: number;
  setEndingLog: (val: number) => void;
  cashDrops: number;
  setCashDrops: (val: number) => void;
  isLedgerBalanced: boolean;
  handleBalanceDrawer: () => void;
}

export default function SafeModule({
  startingSafe,
  setStartingSafe,
  endingLog,
  setEndingLog,
  cashDrops,
  setCashDrops,
  isLedgerBalanced,
  handleBalanceDrawer,
}: SafeModuleProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
      {/* Balance inputs */}
      <div className="lg:col-span-6 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-sans font-bold text-lg text-[#4A2D2A] flex items-center gap-2 mb-4 border-b border-[#E5C6C1]/30 pb-2">
            <Coins className="w-5 h-5 text-yellow-500" />
            <span>Shift Safe Auditing Vault</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-500 block mb-1 font-semibold">Shift Start Holdings</label>
              <input
                type="number"
                value={startingSafe}
                onChange={(e) => setStartingSafe(Number(e.target.value))}
                className="bg-white border border-[#E5C6C1]/50 text-xs px-3 py-2.5 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-yellow-300 focus:border-yellow-400 w-full font-mono h-11"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase text-slate-500 block mb-1 font-semibold">Card Terminal Drops</label>
              <input
                type="number"
                value={cashDrops}
                onChange={(e) => setCashDrops(Number(e.target.value))}
                className="bg-white border border-[#E5C6C1]/50 text-xs px-3 py-2.5 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-yellow-300 focus:border-yellow-400 w-full font-mono h-11"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase text-slate-500 block mb-1 font-semibold">Manual Cash Audit End Log</label>
              <input
                type="number"
                value={endingLog}
                onChange={(e) => setEndingLog(Number(e.target.value))}
                className="bg-white border border-[#E5C6C1]/50 text-xs px-3 py-2.5 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-yellow-300 focus:border-yellow-400 w-full font-mono h-11"
              />
            </div>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 font-mono mt-4">
          Physical drawers are isolated against digital safe ledgers.
        </div>
      </div>

      {/* Balancing diagnostics */}
      <div className="lg:col-span-6 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-sans font-bold text-sm uppercase text-[#4A2D2A] tracking-wider mb-4 border-b border-[#E5C6C1]/30 pb-2">Diagnostics Console</h3>
          
          <div className="space-y-4 font-mono text-xs">
            <div className="bg-slate-50 border border-[#E5C6C1]/20 p-4 rounded-xl space-y-2 shadow-inner">
              <div className="flex justify-between border-b border-white pb-1">
                <span className="text-slate-500">Expected Total Safe:</span>
                <span className="text-slate-800 font-bold">${startingSafe + cashDrops}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Actual Ending Safe:</span>
                <span className="text-slate-800 font-bold">${endingLog}</span>
              </div>
            </div>

            {/* Balanced status indicator */}
            {isLedgerBalanced ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-600 p-4 rounded-xl flex items-center gap-3 shadow-sm">
                <CheckCircle className="w-5 h-5 shrink-0 text-emerald-500" />
                <div>
                  <span className="font-bold block text-sm">✓ LEDGER BALANCED</span>
                  <p className="text-[10px] text-emerald-600 mt-0.5">Expected safe matches manual entry perfectly.</p>
                </div>
              </div>
            ) : (
              <div className="bg-red-50 border border-red-200 text-red-500 p-4 rounded-xl flex items-center gap-3 shadow-sm animate-pulse">
                <AlertTriangle className="w-5 h-5 shrink-0 text-red-500" />
                <div>
                  <span className="font-bold block text-sm">✗ DISCREPANCY DETECTED</span>
                  <p className="text-[10px] text-red-500 mt-0.5">Discrepancy: ${endingLog - (startingSafe + cashDrops)} mismatch.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleBalanceDrawer}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold py-3 px-4 rounded-lg transition cursor-pointer mt-6 h-11"
        >
          Balance Drawer Manually
        </button>
      </div>
    </div>
  );
}
