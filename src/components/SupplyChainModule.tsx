import React from 'react';
import { Globe } from 'lucide-react';
import { Shipment } from '../types';

interface SupplyChainModuleProps {
  shipments: Shipment[];
  advanceShipmentStage: (id: string) => void;
  updateShipmentStage: (id: string, stageIdx: number, status: string) => void;
}

export default function SupplyChainModule({
  shipments,
  advanceShipmentStage,
  updateShipmentStage,
}: SupplyChainModuleProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
      {/* Shipments Ledger */}
      <div className="lg:col-span-5 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 space-y-3">
        <h3 className="font-sans font-bold text-lg text-[#4A2D2A] flex items-center gap-2 mb-4 border-b border-[#E5C6C1]/30 pb-2">
          <Globe className="w-5 h-5 text-emerald-600" />
          <span>Global Cargo Telemetry</span>
        </h3>

        <div className="space-y-3">
          {shipments.map(s => (
            <div
              key={s.id}
              className="bg-white border border-[#E5C6C1]/30 p-3.5 rounded-xl flex flex-col gap-2 hover:border-pink-200 transition shadow-sm"
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-mono text-emerald-600 font-bold">{s.id}</span>
                <span className="text-[10px] text-slate-400 font-mono">{s.carrier}</span>
              </div>
              <p className="text-xs text-slate-700 font-medium">{s.route}</p>
              
              <div className="flex justify-between text-[10px] font-mono text-slate-500 pt-2 border-t border-[#E5C6C1]/20">
                <span>Status:</span>
                <span className="text-pink-600 font-semibold uppercase">{s.status}</span>
              </div>
              
              <button
                onClick={() => advanceShipmentStage(s.id)}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white text-[10px] font-mono py-2 rounded cursor-pointer transition mt-2 text-center h-8 font-semibold"
              >
                Advance Shipment Stage
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Route progress controller visualizer */}
      <div className="lg:col-span-7 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-6">
        <div>
          <h3 className="font-sans font-bold text-sm uppercase text-[#4A2D2A] tracking-wider mb-6">Interactive Route Trackers</h3>
          
          <div className="space-y-12 pt-4">
            {shipments.map(s => (
              <div key={s.id} className="space-y-4">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-600 font-medium">{s.id} Route Path</span>
                  <span className="text-pink-600 font-bold">{s.status}</span>
                </div>

                {/* Node map progressive lines */}
                {/* Fixed container spacing and mobile wrapping using flex-row or overflow */}
                <div className="relative w-full h-10 flex items-center">
                  <div className="absolute inset-x-0 h-1 bg-slate-100 rounded"></div>
                  
                  <div
                    className="absolute left-0 h-1 bg-gradient-to-r from-emerald-400 to-pink-500 rounded transition-all duration-500"
                    style={{ width: `${(s.stage / 3) * 100}%` }}
                  ></div>

                  {['Dispatched', 'In Transit', 'In Customs', 'Arrived at Bay 4'].map((node, nodeIdx) => (
                    <div
                      key={node}
                      onClick={() => updateShipmentStage(s.id, nodeIdx, node)}
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group"
                      style={{ left: `${(nodeIdx / 3) * 100}%` }}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 transition-all duration-300 group-hover:scale-125 ${
                        s.stage >= nodeIdx
                          ? 'bg-white border-emerald-500 scale-110 shadow-[0_0_8px_rgba(16,185,129,0.4)]'
                          : 'bg-white border-slate-300'
                      }`}></div>
                      <span className={`text-[8px] sm:text-[9px] font-mono mt-2 transition-colors duration-200 text-center whitespace-nowrap ${
                        s.stage === nodeIdx ? 'text-pink-600 font-bold' : 'text-slate-400 group-hover:text-slate-700'
                      }`}>
                        {node}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-[10px] text-slate-400 font-mono mt-6">
          Sync interval: 60s differential telemetry pooling.
        </div>
      </div>
    </div>
  );
}
