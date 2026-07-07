import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingCart,
  Package,
  Users,
  Globe,
  ShieldAlert,
  BarChart3,
  Coins,
  Cpu,
  CheckCircle,
  X,
  AlertTriangle,
  RefreshCw,
  Power,
  Lock,
  Terminal,
  Smartphone,
  Menu,
  Shield,
  ArrowRight,
} from 'lucide-react';

import { Product, Customer, Shipment, OverrideTicket } from './types';
import POSModule from './components/POSModule';
import InventoryModule from './components/InventoryModule';
import LoyaltyModule from './components/LoyaltyModule';
import SupplyChainModule from './components/SupplyChainModule';
import VoidModule from './components/VoidModule';
import AnalyticsModule from './components/AnalyticsModule';
import SafeModule from './components/SafeModule';
import HardwareModule from './components/HardwareModule';
import ReceiptModal from './components/ReceiptModal';
import LoginModal from './components/LoginModal';
import LandingView from './components/LandingView';

export default function App() {
  // Global View, Navigation & Auth State
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard'>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [showLogin, setShowLogin] = useState<boolean>(false);
  const [activeModule, setActiveModule] = useState<number>(0);
  const [alert, setAlert] = useState<{ type: 'success' | 'info' | 'error'; message: string } | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Auth Inputs
  const [username, setUsername] = useState('haseemalik315@gmail.com');
  const [password, setPassword] = useState('password');
  const [captchaInput, setCaptchaInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // System Monitor Stats & Logs
  const [systemPing, setSystemPing] = useState(15);
  const [logs, setLogs] = useState<string[]>([
    'System initialization successful.',
    'Fastify v4.24 engine listening on port 3000.',
    'Prisma client connection pool initialized.',
    'Ready for secure telemetry handshakes.',
  ]);

  // Alert Trigger Helper
  const triggerAlert = (type: 'success' | 'info' | 'error', message: string) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 3500);
  };

  // Ping fluctuation simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemPing(prev => Math.max(11, Math.min(22, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Landing Page States & Computed Values
  const [roiVol, setRoiVol] = useState(450000); // Transaction Volume
  const [roiBasket, setRoiBasket] = useState(85); // Basket Size
  const [roiLeakage, setRoiLeakage] = useState(4.2); // Legacy leakage %
  const [faqActive, setFaqActive] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [schemaTab, setSchemaTab] = useState<'fastify' | 'prisma' | 'postgres'>('fastify');

  // Pipeline Simulator State
  const [pipelineActive, setPipelineActive] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(-1);

  // Declarative Pipeline Simulation with absolute memory safety & cleanups
  useEffect(() => {
    if (!pipelineActive) return;

    const steps = [
      'POS Node Input: Ingesting payment packets from Terminals...',
      'Fastify Endpoint: Cleaning payload, verifying JWT signature hash...',
      'Prisma Client: Dynamic connection pooling & horizontal sharding operational...',
      'PostgreSQL Storage: Commit successful. Partitioned tables updated.',
    ];

    const interval = setInterval(() => {
      setPipelineStep(prev => {
        const next = prev + 1;
        if (next < 4) {
          setLogs(l => [...l, `[PIPELINE OK] ${steps[next]}`]);
          return next;
        } else {
          clearInterval(interval);
          setPipelineActive(false);
          setLogs(l => [...l, `[SUCCESS] Secure database commit completed successfully.`]);
          triggerAlert('success', 'Pipeline Data Burst Simulation Completed!');
          return -1;
        }
      });
    }, 1100);

    return () => clearInterval(interval);
  }, [pipelineActive]);

  // Trigger Pipe simulation
  const handleSimulatePipe = () => {
    if (pipelineActive) return;
    setPipelineActive(true);
    setPipelineStep(0);
    setLogs(prev => [...prev, `[INITIATING DATA BURST] Injecting ${roiVol.toLocaleString()} batch entries.`]);
  };
  const computedMetrics = useMemo(() => {
    const annualVolume = roiVol * 12;
    const leakageAmt = annualVolume * (roiLeakage / 100);
    const netSavings = Math.round(leakageAmt * 0.82); // Recover 82% of leakages
    const responseTimeMs = Math.max(14, Math.round(145 - roiVol / 8000));
    const inventoryRev = Math.round(roiVol * 0.045 * (roiBasket / 12));
    return { netSavings, responseTimeMs, inventoryRev };
  }, [roiVol, roiBasket, roiLeakage]);


  // Schema code samples
  const SCHEMA_CODES = {
    fastify: `// Fastify Omnichannel Route Controller
fastify.post('/api/v2/pos/checkout', {
  schema: { body: POSCheckoutSchema }
}, async (request, reply) => {
  const { cart, terminalId, securityHash } = request.body;
  const sanitized = sanitizePayload(cart);
  const dbCommit = await prisma.transaction.create({
    data: { ...sanitized, terminalId }
  });
  return { status: "SECURE_SUCCESS", txId: dbCommit.hash };
});`,
    prisma: `// Prisma Cluster Storage Schema
model Transaction {
  id          String   @id @default(uuid())
  terminalId  String
  subtotal    Decimal  @db.Decimal(12, 2)
  taxRate     Decimal  @db.Decimal(4, 2)
  discount    Decimal  @db.Decimal(12, 2)
  total       Decimal  @db.Decimal(12, 2)
  loyaltyId   String?
  timestamp   DateTime @default(now())
  @@index([terminalId, timestamp])
}`,
    postgres: `-- PostgreSQL Enterprise Shard Index
CREATE INDEX CONCURRENTLY idx_retail_telemetry 
ON "Transaction" (terminalId, timestamp DESC)
WHERE subtotal > 1000.00;
VACUUM ANALYZE "Transaction";`,
  };

  // FAQ Array
  const FAQS = [
    {
      q: 'Is the POS sync truly offline-first?',
      a: 'Yes. Our client edge nodes cache full SQLite relational structures. Upon reconnection, a background Fastify pipeline triggers differential syncing and dual-stage validation to protect ledger history.',
    },
    {
      q: 'How is security guaranteed across remote registers?',
      a: 'Every API payload features dynamic AES-256 wrapping keyed against physical hardware HSM chips. Prisma Client forces cryptographic verification at the database pool layer.',
    },
    {
      q: 'Does it support custom thermal hardware out of the box?',
      a: 'Absolutely. RetailOS implements an abstracted raw driver wrapper compatible with standard Star and Epson protocols via local websocket proxies.',
    },
  ];

  // Module 1: POS Billing Kiosk State
  const [products, setProducts] = useState<Product[]>([
    { id: 'p1', name: 'UltraBook Pro X1', price: 1899, category: 'Compute', sku: 'SKU-COMP-01', stock: 12, image: '💻' },
    { id: 'p2', name: 'Neon Mechanical Keyboard', price: 189, category: 'Peripherals', sku: 'SKU-PER-02', stock: 4, image: '⌨️' },
    { id: 'p3', name: 'CyberScent No.5 Aura', price: 120, category: 'Luxury', sku: 'SKU-LUX-03', stock: 25, image: '🧪' },
    { id: 'p4', name: 'Quantum Laser Mouse', price: 149, category: 'Peripherals', sku: 'SKU-PER-04', stock: 8, image: '🖱️' },
    { id: 'p5', name: 'Holographic VR Visor', price: 599, category: 'Compute', sku: 'SKU-COMP-05', stock: 3, image: '🥽' },
    { id: 'p6', name: 'Superconducting Cooler', price: 79, category: 'Hardware', sku: 'SKU-HARD-06', stock: 19, image: '❄️' },
  ]);
  const [posCategory, setPosCategory] = useState('All');
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0.05); // 5% base discount
  const [receiptModal, setReceiptModal] = useState<any | null>(null);

  // Cart operations
  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      triggerAlert('error', 'Zero stock available in real-time inventory!');
      return;
    }
    setCart(prev => {
      const idx = prev.findIndex(item => item.product.id === product.id);
      if (idx > -1) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { product, qty: 1 }];
    });
    setProducts(prev => prev.map(p => (p.id === product.id ? { ...p, stock: p.stock - 1 } : p)));
    setLogs(prev => [...prev, `[CART] Added ${product.name} to checkout stream.`]);
  };

  const updateCartQty = (productId: string, delta: number) => {
    const item = cart.find(i => i.product.id === productId);
    if (!item) return;
    if (delta > 0 && item.product.stock <= 0) {
      triggerAlert('error', 'Insufficient physical supply to increment quantity.');
      return;
    }

    setCart(prev => {
      return prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.qty + delta;
            return { ...item, qty: newQty };
          }
          return item;
        })
        .filter(item => item.qty > 0);
    });

    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          return { ...p, stock: p.stock - delta };
        }
        return p;
      })
    );
  };

  const removeFromCart = (productId: string) => {
    const item = cart.find(i => i.product.id === productId);
    if (!item) return;
    setCart(prev => prev.filter(i => i.product.id !== productId));
    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          return { ...p, stock: p.stock + item.qty };
        }
        return p;
      })
    );
    setLogs(prev => [...prev, `[CART] Removed ${item.product.name} entirely from cart. Stock restored.`]);
    triggerAlert('info', `Removed ${item.product.name} from checkout.`);
  };

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'CYBER20') {
      setAppliedDiscount(0.2);
      triggerAlert('success', 'Promo Authorized! 20% Off applied to checkout total.');
    } else {
      triggerAlert('error', 'Invalid Promotional Token Key.');
    }
  };

  // Totals calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const cartTax = Math.round(cartSubtotal * 0.13); // 13% tax
  const cartDiscount = Math.round(cartSubtotal * appliedDiscount);
  const cartTotal = Math.max(0, cartSubtotal + cartTax - cartDiscount);

  const handleCheckoutPayment = () => {
    if (cart.length === 0) {
      triggerAlert('error', 'Register Checkout Queue is empty.');
      return;
    }
    setLogs(prev => [...prev, `[PAYMENT] Initiating credit terminal handshakes...`]);
    setTimeout(() => {
      const receipt = {
        txId: `TX-${Math.floor(100000 + Math.random() * 900000)}`,
        timestamp: new Date().toLocaleTimeString(),
        items: [...cart],
        subtotal: cartSubtotal,
        tax: cartTax,
        discount: cartDiscount,
        total: cartTotal,
        cryptHash: 'SHA256::' + Math.random().toString(36).substring(2, 15).toUpperCase(),
      };
      setReceiptModal(receipt);
      setCart([]);
      triggerAlert('success', 'Payment Authorized. Receipt Generated.');
      setLogs(prev => [...prev, `[LEDGER SUCCESS] Transaction ${receipt.txId} committed.`]);
    }, 900);
  };

  // Module 2: Predictive Inventory State
  const [searchQuery, setSearchQuery] = useState('');
  const handleRestockItem = (id: string) => {
    setProducts(prev =>
      prev.map(p => {
        if (p.id === id) {
          setLogs(l => [...l, `[COMPASS RESTOCK] SKU ${p.sku} increased by 50 units.`]);
          return { ...p, stock: p.stock + 50 };
        }
        return p;
      })
    );
    triggerAlert('success', 'SKU Restock Order Executed Immediately.');
  };

  // Module 3: VIP Loyalty Engine State
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 'c1', name: 'Elena Rostova', email: 'elena.r@cyber.io', points: 2450, tier: 'VIP Onyx Member', spend: 14200 },
    { id: 'c2', name: 'Marcus Vance', email: 'marcus.v@prism.net', points: 1200, tier: 'VIP Onyx Member', spend: 5400 },
    { id: 'c3', name: 'Sora Takahashi', email: 'sora@neon.jp', points: 450, tier: 'Regular Fleet', spend: 1800 },
    { id: 'c4', name: 'Amara Okafor', email: 'amara.o@telemetry.za', points: 2850, tier: 'Titanium VIP Tier', spend: 16900 },
  ]);
  const [selectedCustomerId, setSelectedCustomerId] = useState('c1');

  const incrementCustomerPoints = (id: string) => {
    setCustomers(prev =>
      prev.map(c => {
        if (c.id === id) {
          const newPoints = c.points + 100;
          let newTier = c.tier;
          if (newPoints >= 2500) newTier = 'Titanium VIP Tier';
          else if (newPoints >= 1000) newTier = 'VIP Onyx Member';
          else newTier = 'Regular Fleet';
          setLogs(l => [...l, `[LOYALTY BOOST] ${c.name} added 100 points. Tier evaluated to: ${newTier}.`]);
          return { ...c, points: newPoints, tier: newTier };
        }
        return c;
      })
    );
    triggerAlert('success', 'Loyalty Points Ingested & Segment Re-evaluated.');
  };

  // Module 4: Global Supply Chain Telemetry State
  const [shipments, setShipments] = useState<Shipment[]>([
    { id: 's1', route: 'Tokyo Port ──> Seattle Terminal 4', carrier: 'Orion Logistics', stage: 1, status: 'In Transit' },
    { id: 's2', route: 'Frankfurt Depot ──> Munich Hub', carrier: 'HyperCargo Corp', stage: 2, status: 'In Customs' },
    { id: 's3', route: 'Shenzhen Tech Hub ──> Port of LA', carrier: 'Apex Marine', stage: 0, status: 'Dispatched' },
  ]);

  const advanceShipmentStage = (id: string) => {
    setShipments(prev =>
      prev.map(s => {
        if (s.id === id) {
          const nextStage = (s.stage + 1) % 4;
          const stagesText = ['Dispatched', 'In Transit', 'In Customs', 'Arrived at Bay 4'];
          setLogs(l => [...l, `[TELEMETRY] Shipment ${s.id} updated status to: ${stagesText[nextStage]}.`]);
          return { ...s, stage: nextStage, status: stagesText[nextStage] };
        }
        return s;
      })
    );
    triggerAlert('info', 'Supply Chain Telemetry Route Progress Saved.');
  };

  // Explicit Interactive Simulation stage updating
  const updateShipmentStage = (id: string, stageIdx: number, status: string) => {
    setShipments(prev =>
      prev.map(s => {
        if (s.id === id) {
          setLogs(l => [...l, `[TELEMETRY ROUTE NODES] Shipment ${s.id} manually routed to node stage: ${status}.`]);
          return { ...s, stage: stageIdx, status };
        }
        return s;
      })
    );
    triggerAlert('success', `Milestone mapped: shipment ${id} forced to ${status}.`);
  };

  // Module 5: Void, Refund & Override State
  const [overrideTickets, setOverrideTickets] = useState<OverrideTicket[]>([
    { id: 't1', cashier: 'CASHIER_04', terminal: 'TERM-C4', type: 'High Value Refund', amount: 1250, reason: 'Sealed VR Headset Return' },
    { id: 't2', cashier: 'CASHIER_09', terminal: 'TERM-A1', type: 'Manual Override Price Match', amount: 350, reason: 'Keyboard promotion pricing correction' },
    { id: 't3', cashier: 'CASHIER_02', terminal: 'TERM-B2', type: 'Void Transaction Reset', amount: 1899, reason: 'Payment card declined three times' },
  ]);

  const handleProcessTicket = (id: string, action: 'APPROVE' | 'FLAG') => {
    setOverrideTickets(prev => prev.filter(t => t.id !== id));
    const msg =
      action === 'APPROVE'
        ? `Supervisor approved Override Ticket ${id}. Database lock bypass key logged.`
        : `FLAGGED POS TICKET ${id} AS POTENTIAL FRAUD. Security audit scheduled.`;
    setLogs(prev => [...prev, `[SUPERVISOR] ${msg}`]);
    triggerAlert(
      action === 'APPROVE' ? 'success' : 'error',
      action === 'APPROVE' ? 'Override Bypass Approved.' : 'Risk Ticket Flagged for Audit.'
    );
  };

  // Module 6: Deep Real-Time Analytics State
  const [trafficMultiplier, setTrafficMultiplier] = useState(3);
  const chartSalesData = useMemo(() => {
    return [
      { hour: '09:00', sales: 120 * trafficMultiplier },
      { hour: '10:00', sales: 240 * trafficMultiplier },
      { hour: '11:00', sales: 480 * trafficMultiplier },
      { hour: '12:00', sales: 850 * trafficMultiplier },
      { hour: '13:00', sales: 620 * trafficMultiplier },
      { hour: '14:00', sales: 410 * trafficMultiplier },
    ];
  }, [trafficMultiplier]);

  // Module 7: Cash Register & Safe Deposit Audit State
  const [startingSafe, setStartingSafe] = useState(5000);
  const [endingLog, setEndingLog] = useState(5000);
  const [cashDrops, setCashDrops] = useState(1450);
  const isLedgerBalanced = startingSafe + cashDrops === endingLog;

  const handleBalanceDrawer = () => {
    setEndingLog(startingSafe + cashDrops);
    triggerAlert('success', 'Manual override synced! Safe balance matched expected totals.');
    setLogs(prev => [...prev, '[SAFE BALANCE] Adjusted ending cash log to balance drawer expected levels.']);
  };

  // Module 8: Peripherals Console State
  const [peripherals, setPeripherals] = useState({
    thermalPrinter: true,
    barcodeScanner: true,
    biometricPod: false,
  });

  const togglePeripheral = (key: 'thermalPrinter' | 'barcodeScanner' | 'biometricPod') => {
    setPeripherals(prev => {
      const updated = !prev[key];
      setLogs(l => [...l, `[SOCKET] Hardware socket ${key} set to status: ${updated ? 'ACTIVE' : 'DISCONNECTED'}.`]);
      return { ...prev, [key]: updated };
    });
  };

  const handleClearLogs = () => {
    setLogs(['Console stream cleared.', 'Hardware ports listening...']);
  };

  // Navigation interceptor
  const handleRequestDashboardView = (moduleIdx: number) => {
    setActiveModule(moduleIdx);
    if (!isAuthenticated) {
      setShowLogin(true);
      triggerAlert('info', 'Secure gateway authentication requested to access management tools.');
    } else {
      setCurrentView('dashboard');
    }
  };

  // Auth Submit Handshake
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (captchaInput !== '7') {
      setLoginError('MFA Captcha Verification Failed! Calculate: 3 + 4.');
      triggerAlert('error', 'MFA Captcha challenge failed.');
      return;
    }
    setLoginError(null);
    setAuthLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setShowLogin(false);
      setAuthLoading(false);
      setCurrentView('dashboard');
      triggerAlert('success', 'Handshake Authorized. Alpha Station Unlocked.');
      setLogs(prev => [...prev, 'ADMIN_CORE_ALPHA session established via MFA security token.']);
    }, 1200);
  };

  const handleLockStation = () => {
    setIsAuthenticated(false);
    setShowLogin(false);
    setCurrentView('landing');
    setCaptchaInput('');
    triggerAlert('info', 'Secure Terminal Locked & Memory Registers Purged.');
    setLogs([
      'Session ended cleanly.',
      'Memory buffers flushed completely.',
      'Ready for next operator handshake.',
    ]);
  };

  const handleReturnToLanding = () => {
    setShowLogin(false);
    setCurrentView('landing');
    setCaptchaInput('');
    setLoginError(null);
    setShowPassword(false);
    setTimeout(() => {
      document.getElementById('roi-terminal')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="animate-aurora text-slate-800 min-h-screen font-sans antialiased relative overflow-x-hidden selection:bg-pink-500/30 selection:text-pink-900 flex flex-col w-full">
      {/* EMBEDDED IMMERSIVE KEYFRAMES ENGINE */}
      <style>{`
        html, body {
          overflow-x: hidden;
          max-width: 100vw;
          margin: 0;
          padding: 0;
        }

        @keyframes aurora-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes premium-shimmer {
          0% { transform: translateX(-150%) rotate(45deg); }
          100% { transform: translateX(150%) rotate(45deg); }
        }
        @keyframes cyber-pulse-line {
          0%, 100% { stroke: #E5C6C1; stroke-opacity: 0.35; stroke-dasharray: 4,4; }
          50% { stroke: #E06D5E; stroke-opacity: 0.85; stroke-dasharray: none; filter: drop-shadow(0 0 3px rgba(224,109,94,0.4)); }
        }
        @keyframes float-natural {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes modal-entrance {
          0% { transform: scale(0.93) translateY(15px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }

        .animate-aurora {
          background: radial-gradient(circle at 20% 30%, #FFFFFF 0%, #FFF4F2 30%, #FFE2DE 70%, #FFF8F7 100%);
          background-size: 200% 200%;
          animation: aurora-flow 15s ease infinite alternate;
        }

        /* Glassmorphic floating card system matching hover scaled motion with delayed starts */
        .glass-card, 
        .rounded-2xl:not(.exclude-float):not(header):not(.fixed):not(.sticky):not(.nav-dock),
        .rounded-3xl:not(.exclude-float):not(header):not(.fixed):not(.sticky):not(.nav-dock) {
          background: rgba(255, 255, 255, 0.74) !important;
          backdrop-filter: blur(16px) !important;
          border: 1px solid rgba(255, 255, 255, 0.65) !important;
          transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1) !important;
          animation: float-natural 6s ease-in-out infinite;
        }
        .glass-card:hover,
        .rounded-2xl:not(.exclude-float):not(header):not(.fixed):not(.sticky):not(.nav-dock):hover,
        .rounded-3xl:not(.exclude-float):not(header):not(.fixed):not(.sticky):not(.nav-dock):hover {
          transform: scale(1.03) translateY(-4px) !important;
          box-shadow: 0 20px 40px rgba(224, 109, 94, 0.16) !important;
          border-color: rgba(224, 109, 94, 0.45) !important;
        }
        .glass-card:nth-of-type(odd),
        .rounded-2xl:not(.exclude-float):not(header):not(.fixed):not(.sticky):not(.nav-dock):nth-of-type(odd),
        .rounded-3xl:not(.exclude-float):not(header):not(.fixed):not(.sticky):not(.nav-dock):nth-of-type(odd) {
          animation-delay: 1.5s;
        }
        .glass-card:nth-of-type(3n),
        .rounded-2xl:not(.exclude-float):not(header):not(.fixed):not(.sticky):not(.nav-dock):nth-of-type(3n),
        .rounded-3xl:not(.exclude-float):not(header):not(.fixed):not(.sticky):not(.nav-dock):nth-of-type(3n) {
          animation-delay: 3s;
        }

        /* Magnetic & bouncy click triggers */
        button, .btn-magnetic {
          transition: transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.25s, border-color 0.25s, box-shadow 0.25s !important;
        }
        button:active, .btn-magnetic:active {
          transform: scale(0.94) !important;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        .no-scrollbar {
          -ms-overflow-style: none !important;
          scrollbar-width: none !important;
        }

        /* Premium shimmer reflect overlay */
        .shimmer-foil {
          position: relative;
          overflow: hidden;
        }
        .shimmer-foil::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            rgba(255, 255, 255, 0) 30%,
            rgba(255, 255, 255, 0.55) 50%,
            rgba(255, 255, 255, 0) 70%
          );
          transform: rotate(45deg);
          animation: premium-shimmer 3s infinite linear;
          pointer-events: none;
        }

        .animate-cyber-path {
          animation: cyber-pulse-line 4s ease-in-out infinite;
        }

        .animate-modal-zoom {
          animation: modal-entrance 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

      {/* Futuristic Architectural SVG Grid Lines and Curved Paths */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="arch-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#E5C6C1" strokeWidth="0.5" strokeOpacity="0.45" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arch-grid)" />
        
        {/* Dynamic breathing paths */}
        <path d="M -100,300 Q 400,100 900,450 T 1900,150" fill="none" className="animate-cyber-path" strokeWidth="1.5" />
        <path d="M 150,700 Q 650,900 1300,550 T 2100,950" fill="none" className="animate-cyber-path" strokeWidth="1.5" />
      </svg>

      {/* GLOBAL STATUS ALERTS */}
      <AnimatePresence>
        {alert && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl border backdrop-blur-xl shadow-lg max-w-sm"
            style={{
              backgroundColor:
                alert.type === 'success'
                  ? 'rgba(16, 185, 129, 0.12)'
                  : alert.type === 'error'
                  ? 'rgba(239, 68, 68, 0.12)'
                  : 'rgba(139, 92, 246, 0.12)',
              borderColor:
                alert.type === 'success'
                  ? 'rgba(16, 185, 129, 0.4)'
                  : alert.type === 'error'
                  ? 'rgba(239, 68, 68, 0.4)'
                  : 'rgba(139, 92, 246, 0.4)',
            }}
          >
            {alert.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />}
            {alert.type === 'error' && <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />}
            {alert.type === 'info' && <Terminal className="w-4 h-4 text-purple-600 shrink-0" />}
            <p className="text-xs font-semibold text-slate-800">{alert.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP LIQUID GLASS NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-[#E5C6C1]/50 px-4 md:px-8 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="bg-gradient-to-tr from-purple-600 via-pink-500 to-[#E06D5E] p-2 rounded-xl shadow-md">
              <Cpu className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <span className="font-sans font-bold text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-pink-600 to-[#E06D5E]">
                RetailOS
              </span>
              <div className="text-[10px] font-mono text-pink-600 font-bold tracking-wider uppercase">
                Enterprise Hub v2.10
              </div>
            </div>
          </div>

          {/* TELEMETRY TELEMETRIC CHIPS - Desktop View Only */}
          <div className="hidden lg:flex items-center gap-3 font-mono text-[11px] text-slate-600">
            <div className="bg-white/90 border border-[#E5C6C1]/40 px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>
                Fastify: <span className="text-emerald-600 font-bold">ON</span>
              </span>
            </div>
            <div className="bg-white/90 border border-[#E5C6C1]/40 px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping"></span>
              <span>
                Telemetry: <span className="text-purple-600 font-bold">{systemPing}ms</span>
              </span>
            </div>
            <div className="bg-white/90 border border-[#E5C6C1]/40 px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-sm">
              <Smartphone className="w-3.5 h-3.5 text-slate-500" />
              <span>
                Peripherals:{' '}
                <span className="text-pink-600 font-bold">
                  {Object.values(peripherals).filter(Boolean).length}/3
                </span>
              </span>
            </div>

            {isAuthenticated ? (
              <button
                onClick={handleLockStation}
                className="bg-red-50 border border-red-200 text-red-500 hover:bg-red-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2 focus:ring-offset-white px-3.5 py-1.5 rounded-lg cursor-pointer transition flex items-center gap-1.5 text-xs h-9 font-semibold shadow-sm"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Station</span>
              </button>
            ) : (
              <button
                onClick={() => handleRequestDashboardView(0)}
                className="bg-gradient-to-r from-purple-600 via-pink-500 to-[#E06D5E] hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white text-white font-semibold px-4 py-1.5 rounded-lg shadow-sm cursor-pointer transition flex items-center gap-1.5 text-xs h-9"
              >
                <Power className="w-3.5 h-3.5" />
                <span>Station Handshake</span>
              </button>
            )}
          </div>

          {/* MOBILE RESPONSIVE HAMBURGER MENU BUTTON */}
          <div className="flex lg:hidden items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLockStation}
                className="bg-red-50 border border-red-200 text-red-500 px-3 py-1.5 rounded-lg text-xs font-semibold"
              >
                Lock
              </button>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative w-10 h-10 flex flex-col items-center justify-center gap-1 bg-white border border-[#E5C6C1]/50 rounded-xl text-slate-700 hover:text-slate-900 focus:text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white cursor-pointer shadow-sm active:scale-95 transition-transform duration-150"
              aria-label="Toggle navigation menu"
            >
              <div className={`w-5.5 h-0.5 bg-slate-800 rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : ''}`}></div>
              <div className={`w-5.5 h-0.5 bg-slate-800 rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 h-0' : ''}`}></div>
              <div className={`w-5.5 h-0.5 bg-slate-800 rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></div>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENUS DRAWERS - ANIMATED */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-[#E5C6C1]/50 fixed top-16 left-0 right-0 z-30 p-5 shadow-xl space-y-4"
          >
            <div className="flex flex-col gap-2.5 font-sans font-semibold">
              <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">
                RetailOS Navigator
              </span>
              <button
                onClick={() => {
                  setCurrentView('landing');
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left py-2.5 px-4 rounded-xl text-xs transition ${
                  currentView === 'landing' ? 'bg-pink-50 text-pink-600 font-bold' : 'text-slate-600'
                }`}
              >
                Corporate Home
              </button>

              {isAuthenticated ? (
                <div className="space-y-1">
                  {[
                    { icon: ShoppingCart, label: 'OmniPOS Register' },
                    { icon: Package, label: 'Stock Compass' },
                    { icon: Users, label: 'CRM Loyalty' },
                    { icon: Globe, label: 'Supply Ledger' },
                    { icon: ShieldAlert, label: 'Void Supervisor' },
                    { icon: BarChart3, label: 'Deep Analytics' },
                    { icon: Coins, label: 'Safe Balance' },
                    { icon: Cpu, label: 'Hardware Core' },
                  ].map((mod, idx) => {
                    const Icon = mod.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveModule(idx);
                          setCurrentView('dashboard');
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full text-left py-2 px-4 rounded-xl text-xs flex items-center gap-2.5 transition ${
                          currentView === 'dashboard' && activeModule === idx
                            ? 'bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 text-pink-600 font-bold border-l-4 border-pink-500'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 text-slate-500" />
                        <span>{mod.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleRequestDashboardView(0);
                  }}
                  className="w-full text-center bg-gradient-to-r from-purple-600 via-pink-500 to-[#E06D5E] focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white text-white py-3 rounded-xl text-xs font-bold"
                >
                  Authorize System Handshake
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTAINER PLATFORM */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 flex-1 flex flex-col justify-start">
        {/* LANDING PERSISTED SCREEN */}
        {currentView === 'landing' && (
          <LandingView
            roiVol={roiVol}
            setRoiVol={setRoiVol}
            roiBasket={roiBasket}
            setRoiBasket={setRoiBasket}
            roiLeakage={roiLeakage}
            setRoiLeakage={setRoiLeakage}
            computedMetrics={computedMetrics}
            pipelineActive={pipelineActive}
            pipelineStep={pipelineStep}
            handleSimulatePipe={handleSimulatePipe}
            logs={logs}
            setLogs={setLogs}
            schemaTab={schemaTab}
            setSchemaTab={setSchemaTab}
            SCHEMA_CODES={SCHEMA_CODES}
            FAQS={FAQS}
            faqActive={faqActive}
            setFaqActive={setFaqActive}
            newsletterEmail={newsletterEmail}
            setNewsletterEmail={setNewsletterEmail}
            newsletterSuccess={newsletterSuccess}
            setNewsletterSuccess={setNewsletterSuccess}
            triggerAlert={triggerAlert}
            handleRequestDashboardView={handleRequestDashboardView}
          />
        )}

        {/* AUTHENTICATED WORKSPACE MODULES VIEW */}
        {currentView === 'dashboard' && isAuthenticated && (
          <div className="py-6 flex-1 flex flex-col justify-start pb-28 md:pb-12">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start w-full">
              <aside className="hidden xl:flex flex-col gap-5 bg-white/20 backdrop-blur-3xl border border-white/80 shadow-[0_24px_80px_rgba(255,255,255,0.16)] rounded-3xl p-6 min-h-[calc(100vh-7rem)] sticky top-24">
                <div className="space-y-4">
                  <span className="text-[11px] uppercase tracking-[0.3em] font-mono text-pink-600">Control Console</span>
                  <h2 className="text-3xl font-bold text-slate-900">RetailOS Command Hub</h2>
                  <p className="text-sm text-slate-600 leading-6">Navigate the operational modules with premium glass UI controls and live system state.</p>
                </div>

                <div className="space-y-3">
                  {[
                    { icon: ShoppingCart, label: 'OmniPOS Register' },
                    { icon: Package, label: 'Stock Compass' },
                    { icon: Users, label: 'CRM Loyalty' },
                    { icon: Globe, label: 'Supply Ledger' },
                    { icon: ShieldAlert, label: 'Void Supervisor' },
                    { icon: BarChart3, label: 'Deep Analytics' },
                    { icon: Coins, label: 'Safe Balance' },
                    { icon: Cpu, label: 'Hardware Core' },
                  ].map((mod, idx) => {
                    const Icon = mod.icon;
                    const isActive = activeModule === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveModule(idx)}
                        className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-2xl transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 ${
                          isActive
                            ? 'bg-[#E5C6C1]/50 text-slate-900 font-bold shadow-sm'
                            : 'bg-white/60 text-slate-700 hover:bg-white hover:text-slate-900 focus:bg-white focus:text-slate-900 focus-visible:bg-white focus-visible:text-slate-900 active:bg-slate-100 active:text-slate-900'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-semibold text-sm">{mod.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-auto space-y-4">
                  <div className="bg-white/70 border border-[#E5C6C1]/60 rounded-3xl p-4 shadow-sm">
                    <p className="text-[11px] uppercase tracking-[0.24em] font-semibold text-slate-500">Live status</p>
                    <div className="mt-3 text-sm text-slate-800">
                      Active module: <span className="font-bold">{['OmniPOS Register','Stock Compass','CRM Loyalty','Supply Ledger','Void Supervisor','Deep Analytics','Safe Balance','Hardware Core'][activeModule]}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleLockStation}
                    className="w-full bg-white/80 border border-red-200 text-red-600 hover:bg-red-500 hover:text-white transition px-4 py-3 rounded-2xl font-semibold shadow-sm"
                  >
                    <Lock className="w-4 h-4 inline-block mr-2" /> Lock Station
                  </button>
                </div>
              </aside>

              <div className="flex-1 space-y-6 xl:col-span-2">
                {/* FLOATING TOP/BOTTOM DOCK LAYOUT SYSTEM */}
                <div className="flex items-center justify-center w-full">
                  <div className="fixed bottom-0 left-0 right-0 z-45 md:relative md:bottom-auto bg-white/90 md:bg-white/70 backdrop-blur-xl border-t md:border border-[#E5C6C1]/50 p-3 flex flex-col gap-3 shadow-xl justify-between overflow-x-auto whitespace-nowrap no-scrollbar max-w-full md:rounded-2xl exclude-float nav-dock">
                    <div className="flex items-center justify-between gap-3 md:justify-start md:gap-6">
                      <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-slate-500">Dashboard module status</span>
                      <span className="text-[11px] text-slate-600 md:block hidden">Section selection is sidebar-only.</span>
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap no-scrollbar">
                      {[
                        { icon: ShoppingCart, label: 'OmniPOS Register' },
                        { icon: Package, label: 'Stock Compass' },
                        { icon: Users, label: 'CRM Loyalty' },
                        { icon: Globe, label: 'Supply Ledger' },
                        { icon: ShieldAlert, label: 'Void Supervisor' },
                        { icon: BarChart3, label: 'Deep Analytics' },
                        { icon: Coins, label: 'Safe Balance' },
                        { icon: Cpu, label: 'Hardware Core' },
                      ].map((mod, idx) => {
                        const Icon = mod.icon;
                        const isActive = activeModule === idx;
                        return (
                          <div
                            key={idx}
                            className={`inline-flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3.5 py-2 rounded-xl text-[10px] md:text-xs font-bold transition shrink-0 h-12 md:h-10 justify-center ${
                              isActive
                                ? 'bg-[#E5C6C1]/50 text-slate-900 font-bold shadow-sm'
                                : 'bg-white/80 text-slate-700 hover:text-slate-900 focus:text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-300 focus:ring-offset-2 focus:ring-offset-white'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="hidden sm:inline">{mod.label}</span>
                            <span className="inline sm:hidden text-[9px]">{mod.label.split(' ')[0]}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* DYNAMIC SCREEN MATRIX INJECTION */}
                <div className="w-full flex-1 flex flex-col justify-stretch">
                  {activeModule === 0 && (
                    <POSModule
                      products={products}
                      posCategory={posCategory}
                      setPosCategory={setPosCategory}
                      cart={cart}
                      addToCart={addToCart}
                      updateCartQty={updateCartQty}
                      removeFromCart={removeFromCart}
                      promoCode={promoCode}
                      setPromoCode={setPromoCode}
                      applyPromo={applyPromo}
                      cartSubtotal={cartSubtotal}
                      cartTax={cartTax}
                      cartDiscount={cartDiscount}
                      cartTotal={cartTotal}
                      handleCheckoutPayment={handleCheckoutPayment}
                    />
                  )}

                  {activeModule === 1 && (
                    <InventoryModule
                      products={products}
                      searchQuery={searchQuery}
                      setSearchQuery={setSearchQuery}
                      handleRestockItem={handleRestockItem}
                    />
                  )}

                  {activeModule === 2 && (
                    <LoyaltyModule
                      customers={customers}
                      selectedCustomerId={selectedCustomerId}
                      setSelectedCustomerId={setSelectedCustomerId}
                      incrementCustomerPoints={incrementCustomerPoints}
                    />
                  )}

                  {activeModule === 3 && (
                    <SupplyChainModule
                      shipments={shipments}
                      advanceShipmentStage={advanceShipmentStage}
                      updateShipmentStage={updateShipmentStage}
                    />
                  )}

                  {activeModule === 4 && (
                    <VoidModule overrideTickets={overrideTickets} handleProcessTicket={handleProcessTicket} />
                  )}

                  {activeModule === 5 && (
                    <AnalyticsModule
                      chartSalesData={chartSalesData}
                      trafficMultiplier={trafficMultiplier}
                      setTrafficMultiplier={setTrafficMultiplier}
                    />
                  )}

                  {activeModule === 6 && (
                    <SafeModule
                      startingSafe={startingSafe}
                      setStartingSafe={setStartingSafe}
                      endingLog={endingLog}
                      setEndingLog={setEndingLog}
                      cashDrops={cashDrops}
                      setCashDrops={setCashDrops}
                      isLedgerBalanced={isLedgerBalanced}
                      handleBalanceDrawer={handleBalanceDrawer}
                    />
                  )}

                  {activeModule === 7 && (
                    <HardwareModule
                      peripherals={peripherals}
                      togglePeripheral={togglePeripheral}
                      logs={logs}
                      clearLogs={handleClearLogs}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* LOGIN MODAL GATEKEEPER */}
      {showLogin && (
        <LoginModal
          emailInput={username}
          setEmailInput={setUsername}
          passwordInput={password}
          setPasswordInput={setPassword}
          captchaInput={captchaInput}
          setCaptchaInput={setCaptchaInput}
          captchaAnswer="7"
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          onLoginSubmit={handleAuthSubmit}
          onReturnToLanding={handleReturnToLanding}
          errorMsg={loginError}
        />
      )}

      {/* CHECKOUT PRINT RECEIPT DIALOG */}
      <ReceiptModal receipt={receiptModal} onClose={() => setReceiptModal(null)} />
    </div>
  );
}
