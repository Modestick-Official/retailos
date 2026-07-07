import React from 'react';
import { Cpu } from 'lucide-react';

interface HardwareModuleProps {
  peripherals: {
    thermalPrinter: boolean;
    barcodeScanner: boolean;
    biometricPod: boolean;
  };
  togglePeripheral: (key: 'thermalPrinter' | 'barcodeScanner' | 'biometricPod') => void;
  logs: string[];
  clearLogs: () => void;
}

export default function HardwareModule({
  peripherals,
  togglePeripheral,
  logs,
  clearLogs,
}: HardwareModuleProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch w-full">
      {/* Socket switches */}
      <div className="lg:col-span-5 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-sans font-bold text-lg text-[#4A2D2A] flex items-center gap-2 mb-4 border-b border-[#E5C6C1]/30 pb-2">
            <Cpu className="w-5 h-5 text-indigo-600" />
            <span>Peripheral Sockets Console</span>
          </h3>

          <div className="space-y-4">
            {[
              { key: 'thermalPrinter', label: 'Star Thermal Printer Support', desc: 'Auto printing of invoice receipts' },
              { key: 'barcodeScanner', label: 'Laser Optic Scanner Ingestion', desc: 'UPC code scans triggers pos add' },
              { key: 'biometricPod', label: 'Biometric fingerprint Sensor login', desc: 'Secure local lock-on handshake' }
            ].map((item) => (
              <div key={item.key} className="flex flex-col gap-2 p-3.5 rounded-xl bg-white border border-[#E5C6C1]/30 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="font-bold text-slate-800 text-xs block">{item.label}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => togglePeripheral(item.key as any)}
                    className={`w-11 h-6 rounded-full transition relative cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white ${
                      peripherals[item.key as 'thermalPrinter' | 'barcodeScanner' | 'biometricPod']
                        ? 'bg-pink-500'
                        : 'bg-slate-200'
                    }`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-300 shadow-sm ${
                      peripherals[item.key as 'thermalPrinter' | 'barcodeScanner' | 'biometricPod']
                        ? 'right-1'
                        : 'left-1'
                    }`}></div>
                  </button>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                  <span className="text-[9px] font-mono text-slate-400">Hardware Bandwidth:</span>
                  <span className={`text-[9px] font-mono font-bold ${
                    peripherals[item.key as 'thermalPrinter' | 'barcodeScanner' | 'biometricPod']
                      ? 'text-pink-600'
                      : 'text-red-500'
                  }`}>
                    {peripherals[item.key as 'thermalPrinter' | 'barcodeScanner' | 'biometricPod']
                      ? item.key === 'thermalPrinter'
                        ? '12 MB/s (Star Bluetooth 4.2)'
                        : item.key === 'barcodeScanner'
                        ? '480 MB/s (USB-C 3.0 Optical)'
                        : '1.2 GB/s (Biometric Crypt HSM)'
                      : 'OFFLINE (DISCONNECTED)'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-[10px] text-slate-400 font-mono mt-4">
          All sockets run over low-latency websockets.
        </div>
      </div>

      {/* Terminal console stream logs */}
      <div className="lg:col-span-7 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_0_rgba(229,198,193,0.18)] rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-sans font-bold text-sm uppercase text-[#4A2D2A] tracking-wider mb-4 border-b border-[#E5C6C1]/30 pb-2">Ingestion Console Stream</h3>
          
          <div className="h-56 bg-slate-900 border border-slate-800 p-4 rounded-xl font-mono text-[10px] text-pink-300 overflow-y-auto space-y-1.5 shadow-inner">
            {logs.slice(-10).map((l, idx) => (
              <div key={idx} className="flex gap-2">
                <span className="text-slate-500 shrink-0 select-none">[{idx}]</span>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={clearLogs}
          className="text-xs text-slate-500 hover:text-pink-600 font-semibold cursor-pointer underline text-left mt-4"
        >
          Clear Console Stream
        </button>
      </div>
    </div>
  );
}
