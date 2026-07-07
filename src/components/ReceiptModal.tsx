import React from 'react';
import { motion } from 'motion/react';
import { X, Printer, Shield } from 'lucide-react';
import { ReceiptData } from '../types';

interface ReceiptModalProps {
  receipt: ReceiptData | null;
  onClose: () => void;
}

export default function ReceiptModal({ receipt, onClose }: ReceiptModalProps) {
  if (!receipt) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="bg-white border border-[#E5C6C1]/40 rounded-2xl shadow-[0_12px_40px_rgba(229,198,193,0.35)] w-full max-w-md p-6 relative overflow-hidden"
      >
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 focus:text-slate-900 bg-slate-50 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white p-1.5 rounded-full transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Receipt content */}
        <div className="space-y-4">
          <div className="text-center pb-4 border-b border-dashed border-[#E5C6C1]/40">
            <h3 className="font-sans font-bold text-lg text-slate-800">RETAILOS COORPORATION</h3>
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-0.5">Secure Transaction Invoice</p>
          </div>

          <div className="space-y-1 text-[11px] font-mono text-slate-500">
            <div className="flex justify-between">
              <span>TX REF ID:</span>
              <span className="text-slate-800 font-semibold">{receipt.txId}</span>
            </div>
            <div className="flex justify-between">
              <span>TIMESTAMP:</span>
              <span className="text-slate-800 font-semibold">{receipt.timestamp}</span>
            </div>
            <div className="flex justify-between">
              <span>CRYPTO SEC:</span>
              <span className="text-slate-800 font-semibold truncate max-w-[160px]">{receipt.cryptHash}</span>
            </div>
          </div>

          {/* Items list */}
          <div className="border-b border-dashed border-[#E5C6C1]/40 pb-4 pt-2">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-2 font-bold">Checkout Line items</span>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {receipt.items.map(item => (
                <div key={item.product.id} className="flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-700">{item.product.name}</span>
                    <span className="text-[10px] text-slate-400 block font-mono">{item.qty} units @ ${item.product.price} each</span>
                  </div>
                  <span className="font-mono font-bold text-slate-800">${item.product.price * item.qty}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="space-y-1.5 pt-1.5 text-xs font-mono">
            <div className="flex justify-between text-slate-500">
              <span>Basket Subtotal</span>
              <span>${receipt.subtotal}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>National Tax (13%)</span>
              <span>+${receipt.tax}</span>
            </div>
            <div className="flex justify-between text-emerald-600 font-bold">
              <span>Applied Deductions</span>
              <span>-${receipt.discount}</span>
            </div>
            <div className="flex justify-between text-slate-800 font-bold text-sm pt-2 border-t border-[#E5C6C1]/30">
              <span>AMOUNT PAID</span>
              <span className="text-pink-600">${receipt.total}</span>
            </div>
          </div>

          {/* Printing feedback */}
          <div className="pt-4 flex flex-col gap-2">
            <button
              onClick={() => window.print()}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs py-3 rounded-lg transition duration-200 shadow-md cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice Receipt</span>
            </button>
            <div className="flex items-center justify-center gap-1.5 text-[9px] font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 p-2 rounded-lg">
              <Shield className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
              <span>Bypass keys committed. Database records isolated.</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
