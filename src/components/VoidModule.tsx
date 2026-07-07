import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, CheckCircle } from 'lucide-react';
import { OverrideTicket } from '../types';

interface VoidModuleProps {
  overrideTickets: OverrideTicket[];
  handleProcessTicket: (id: string, action: 'APPROVE' | 'FLAG') => void;
}

export default function VoidModule({
  overrideTickets,
  handleProcessTicket,
}: VoidModuleProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
      {/* Supervisor claims list */}
      <div className="lg:col-span-5 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 space-y-3">
        <h3 className="font-sans font-bold text-lg text-[#4A2D2A] flex items-center gap-2 mb-4 border-b border-[#E5C6C1]/30 pb-2">
          <ShieldAlert className="w-5 h-5 text-red-500" />
          <span>Security Claims Override Queue</span>
        </h3>

        <div className="space-y-3">
          {overrideTickets.length === 0 ? (
            <div className="text-center py-12 text-slate-400 font-mono text-xs">
              <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-2 opacity-60" />
              <p className="font-semibold text-slate-700">All Override Tickets Processed.</p>
            </div>
          ) : (
            <div className="space-y-3 relative">
              <AnimatePresence mode="popLayout">
                {overrideTickets.map(t => (
                  <motion.div
                    key={t.id}
                    layout
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 80, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="bg-white border border-[#E5C6C1]/30 p-3.5 rounded-xl space-y-1.5 hover:border-pink-200 transition shadow-sm"
                  >
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-red-500 font-bold">{t.id}</span>
                      <span className="text-slate-500 font-semibold">${t.amount} Claim</span>
                    </div>
                    <p className="text-xs text-slate-800 font-medium">{t.type}</p>
                    <p className="text-[10px] text-slate-400 italic">{t.reason}</p>
                    <div className="flex gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => handleProcessTicket(t.id, 'APPROVE')}
                        className="w-1/2 bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-600 hover:text-white text-[9px] font-bold py-1.5 rounded cursor-pointer transition h-8 truncate"
                      >
                        Approve Override
                      </button>
                      <button
                        onClick={() => handleProcessTicket(t.id, 'FLAG')}
                        className="w-1/2 bg-red-50 border border-red-200 text-red-500 hover:bg-red-500 hover:text-white text-[9px] font-bold py-1.5 rounded cursor-pointer transition h-8 truncate"
                      >
                        Flag Fraud Risk
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Audit trail / Security log */}
      <div className="lg:col-span-7 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h3 className="font-sans font-bold text-sm uppercase text-[#4A2D2A] tracking-wider mb-4 border-b border-[#E5C6C1]/30 pb-2">Supervisor Security Log</h3>
          
          <div className="bg-slate-50 border border-[#E5C6C1]/20 p-4 rounded-xl space-y-2 font-mono text-[10px] leading-relaxed text-red-600 shadow-inner">
            <div className="flex gap-2">
              <span className="text-slate-400 shrink-0">[12:41:02]</span>
              <span>SYS_AUDIT: Cash drawer TERM-C4 double-refund alert issued automatically.</span>
            </div>
            <div className="flex gap-2">
              <span className="text-slate-400 shrink-0">[12:44:31]</span>
              <span>BYPASS_SEC: Manual discount rate authorized on terminal B2 by operator level 2.</span>
            </div>
            <div className="flex gap-2">
              <span className="text-slate-400 shrink-0">[12:49:15]</span>
              <span>INTEG_WARN: Prisma engine transaction isolation forced to serializable blocks.</span>
            </div>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 font-mono mt-4">
          All override decisions are cryptographically recorded onto local auditing blocks.
        </div>
      </div>
    </div>
  );
}
