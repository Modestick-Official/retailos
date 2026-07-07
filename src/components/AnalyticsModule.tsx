import React from 'react';
import { BarChart3 } from 'lucide-react';

interface AnalyticsModuleProps {
  chartSalesData: { hour: string; sales: number }[];
  trafficMultiplier: number;
  setTrafficMultiplier: (mult: number) => void;
}

export default function AnalyticsModule({
  chartSalesData,
  trafficMultiplier,
  setTrafficMultiplier,
}: AnalyticsModuleProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
      {/* Performance metrics charts */}
      <div className="lg:col-span-8 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 space-y-6">
        <h3 className="font-sans font-bold text-lg text-[#4A2D2A] flex items-center gap-2 border-b border-[#E5C6C1]/30 pb-2">
          <BarChart3 className="w-5 h-5 text-pink-500" />
          <span>Deep Telemetry Analytics Dashboard</span>
        </h3>

        {/* Chart list */}
        <div className="space-y-4">
          {chartSalesData.map(d => (
            <div key={d.hour} className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-slate-600">
                <span>Hour: {d.hour}</span>
                <span>Sales: <span className="text-pink-600 font-bold">${d.sales.toLocaleString()}</span></span>
              </div>

              {/* Polish Progress bar as chart element */}
              <div className="w-full h-3 bg-slate-100 border border-slate-200 rounded overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-[#E06D5E] rounded transition-all duration-500"
                  style={{ width: `${Math.min(100, (d.sales / 12000) * 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Traffic stress controller */}
      <div className="lg:col-span-4 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-sans font-bold text-sm uppercase text-[#4A2D2A] tracking-wider mb-4 border-b border-[#E5C6C1]/30 pb-2">Traffic Stress Test</h3>
          
          <div className="space-y-6 pt-4">
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-slate-500">Telemetry Volume Multiplier</span>
                <span className="text-pink-600 font-bold">{trafficMultiplier}x Traffic</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={trafficMultiplier}
                onChange={(e) => setTrafficMultiplier(Number(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
              />
            </div>

            <div className="bg-slate-50 border border-[#E5C6C1]/20 p-4 rounded-xl space-y-2 font-mono text-xs shadow-inner">
              <span className="text-[10px] text-slate-400 uppercase block font-bold">Active Server Overheads</span>
              <div className="flex justify-between border-b border-white pb-1">
                <span className="text-slate-500">Fastify Threads:</span>
                <span className="text-slate-700 font-bold">{12 * trafficMultiplier} active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">PostgreSQL Memory CPU:</span>
                <span className="text-pink-600 font-bold">{Math.round(8 * trafficMultiplier)}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 font-mono mt-4">
          Stress testing evaluates prisma pooling throughput under extreme traffic spikes.
        </div>
      </div>
    </div>
  );
}
