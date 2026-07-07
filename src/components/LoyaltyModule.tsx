import React from 'react';
import { motion } from 'motion/react';
import { Users } from 'lucide-react';
import { Customer } from '../types';

interface LoyaltyModuleProps {
  customers: Customer[];
  selectedCustomerId: string;
  setSelectedCustomerId: (id: string) => void;
  incrementCustomerPoints: (id: string) => void;
}

export default function LoyaltyModule({
  customers,
  selectedCustomerId,
  setSelectedCustomerId,
  incrementCustomerPoints,
}: LoyaltyModuleProps) {
  const customer = customers.find(c => c.id === selectedCustomerId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
      {/* Customers selector */}
      <div className="lg:col-span-5 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5">
        <h3 className="font-sans font-bold text-lg text-[#4A2D2A] flex items-center gap-2 mb-4 border-b border-[#E5C6C1]/30 pb-2">
          <Users className="w-5 h-5 text-indigo-500" />
          <span>Loyalty Member Database</span>
        </h3>

        <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
          {customers.map(c => (
            <div
              key={c.id}
              onClick={() => setSelectedCustomerId(c.id)}
              className={`p-3 rounded-xl border cursor-pointer transition duration-300 flex items-center justify-between ${
                selectedCustomerId === c.id
                  ? 'bg-indigo-50/50 border-indigo-300 shadow-sm'
                  : 'bg-white border-[#E5C6C1]/30 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div>
                <span className="font-bold text-slate-800 block text-xs">{c.name}</span>
                <span className="text-[10px] font-mono text-slate-400">{c.email}</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono font-semibold text-slate-700 block">{c.points} pts</span>
                <span className={`text-[9px] font-mono font-bold ${
                  c.tier === 'Titanium VIP Tier' ? 'text-cyan-600' : c.tier === 'VIP Onyx Member' ? 'text-purple-600' : 'text-slate-400'
                }`}>
                  {c.tier}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Customer Dossier details */}
      <div className="lg:col-span-7 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-6">
        {customer ? (
          <>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E5C6C1]/30 pb-3">
                <div>
                  <h4 className="text-base font-bold text-slate-800">{customer.name}</h4>
                  <span className="text-xs font-mono text-slate-400">{customer.id}</span>
                </div>
                <motion.span
                  key={customer.tier}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: [1.2, 0.95, 1], opacity: 1 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all duration-300 ${
                    customer.tier === 'Titanium VIP Tier'
                      ? 'bg-cyan-50 border border-cyan-200 text-cyan-600 shadow-sm'
                      : customer.tier === 'VIP Onyx Member'
                      ? 'bg-purple-50 border border-purple-200 text-purple-600 shadow-sm'
                      : 'bg-slate-50 border border-slate-200 text-slate-500'
                  }`}
                >
                  {customer.tier}
                </motion.span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 font-mono text-xs">
                <div className="bg-white p-4 rounded-xl border border-[#E5C6C1]/20 shadow-sm">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Points Wallet</span>
                  <span className="text-2xl font-bold text-slate-800 mt-1 block">{customer.points} points</span>
                  <span className="text-[9px] text-slate-400 block mt-1">Upgrade at 2,500 pts</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-[#E5C6C1]/20 shadow-sm">
                  <span className="text-slate-400 block text-[10px] uppercase font-semibold">Lifetime Invoiced Spend</span>
                  <span className="text-2xl font-bold text-emerald-600 mt-1 block">${customer.spend.toLocaleString()}</span>
                  <span className="text-[9px] text-slate-400 block mt-1">Direct corporate accounts</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5C6C1]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-slate-500 max-w-sm leading-relaxed">
                Points boost increments loyalty score immediately and evaluates tier promotion rankings.
              </span>
              <button
                onClick={() => incrementCustomerPoints(customer.id)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-3 rounded-lg cursor-pointer transition shrink-0 h-11"
              >
                Add Loyalty Points (+100)
              </button>
            </div>
          </>
        ) : (
          <div className="h-full flex items-center justify-center text-center text-slate-400 py-12">
            No customer selected.
          </div>
        )}
      </div>
    </div>
  );
}
