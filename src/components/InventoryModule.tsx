import React from 'react';
import { Package, Search } from 'lucide-react';
import { Product } from '../types';

interface InventoryModuleProps {
  products: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleRestockItem: (id: string) => void;
}

export default function InventoryModule({
  products,
  searchQuery,
  setSearchQuery,
  handleRestockItem,
}: InventoryModuleProps) {
  const filteredProducts = products.filter(
    p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
      {/* Stock search & stats */}
      <div className="lg:col-span-4 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-sans font-bold text-lg text-[#4A2D2A] flex items-center gap-2 mb-4">
            <Package className="w-5 h-5 text-purple-600" />
            <span>Predictive Stock Compass</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-500 block mb-1 font-semibold">Search SKU or Item</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. UltraBook..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white border border-[#E5C6C1]/50 text-xs pl-8 pr-3 py-2 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-300 focus:border-purple-400 w-full h-10"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3.5" />
              </div>
            </div>

            <div className="bg-white border border-[#E5C6C1]/20 p-4 rounded-xl space-y-3 font-mono text-xs shadow-sm">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">Telemetry Overview</span>
              <div className="flex justify-between border-b border-slate-50 pb-1">
                <span className="text-slate-500">Total Unique SKUs:</span>
                <span className="text-slate-800 font-bold">{products.length}</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 pb-1">
                <span className="text-slate-500">Low Stock Alerts:</span>
                <span className="text-red-500 font-bold">{products.filter(p => p.stock <= 4).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Warehouse Sections:</span>
                <span className="text-purple-600 font-bold">Sectors A, B, L</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 font-mono mt-4">
          Warehouse status monitored via local sensors.
        </div>
      </div>

      {/* Stock list table/grid */}
      <div className="lg:col-span-8 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5">
        <h3 className="font-sans font-bold text-sm uppercase text-[#4A2D2A] tracking-wider mb-4 border-b border-[#E5C6C1]/30 pb-2">SKU Inventory Audit</h3>
        
        {/* On mobile, we render scrollable container or cards. Let's make sure there's NO cutting off on mobile */}
        <div className="overflow-x-auto w-full -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="w-full text-left border-collapse text-xs min-w-[500px]">
            <thead>
              <tr className="border-b border-[#E5C6C1]/40 text-slate-400 uppercase text-[10px] font-mono">
                <th className="py-2.5">Item Name / SKU</th>
                <th className="py-2.5">Stock Level</th>
                <th className="py-2.5">Status</th>
                <th className="py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5C6C1]/20">
              {filteredProducts.map(p => {
                const isLow = p.stock <= 4;
                return (
                  <tr key={p.id} className="hover:bg-slate-50/50">
                    <td className="py-3">
                      <span className="font-bold text-slate-800 block">{p.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">{p.sku}</span>
                    </td>
                    <td className="py-3 font-mono font-semibold text-slate-700">{p.stock} units</td>
                    <td className="py-3">
                      {isLow ? (
                        <span className="inline-flex items-center gap-1 bg-red-50 border border-red-200 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                          Low Supply
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Optimal
                        </span>
                      )}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => handleRestockItem(p.id)}
                        className="bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-600 hover:text-slate-900 focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white px-3.5 py-1.5 rounded text-[10px] font-bold cursor-pointer transition h-8 inline-flex items-center"
                      >
                        Order Restock (+50)
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-400 font-mono">
                    No matching items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
