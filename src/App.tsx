/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  LayoutDashboard, 
  MessageSquare, 
  CreditCard, 
  Code2, 
  Settings, 
  MapPin, 
  TrendingUp, 
  Clock, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Database,
  Webhook,
  Smartphone,
  Send,
  UserCheck,
  MoreVertical,
  Search,
  Bell,
  Menu,
  X,
  ShoppingBag,
  ShoppingCart,
  Box,
  Zap,
  ShieldCheck,
  Mail,
  Lock,
  ChevronLeft,
  Package,
  Truck,
  ArrowUpRight,
  Filter,
  Globe,
  Terminal,
  Activity,
  ArrowRightLeft,
  LockKeyhole,
  Wallet,
  Coins
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Merchant, Node, Payout, WebhookEvent } from './types';
import { MOCK_MERCHANTS, MOCK_NODES, MOCK_PAYOUTS } from './constants';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
      "relative flex items-center gap-2 px-4 py-2 transition-all duration-300 group overflow-hidden",
      active 
        ? "text-teal-400" 
        : "text-slate-500 hover:text-white"
    )}
  >
    <Icon className={cn("w-4 h-4 transition-transform duration-300", active ? "scale-110" : "group-hover:scale-110")} />
    <span className="text-sm font-semibold tracking-tight">{label}</span>
    {active && (
      <motion.div 
        layoutId="active-underline" 
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-400 rounded-full" 
      />
    )}
  </button>
);

const Card = ({ children, title, subtitle, className, padding = true }: { children: React.ReactNode, title?: string, subtitle?: string, className?: string, padding?: boolean }) => (
  <div className={cn(
    "bg-[#141414] border border-[#222] rounded-3xl overflow-hidden transition-all duration-500 hover:border-teal-500/30", 
    className
  )}>
    {(title || subtitle) && (
      <div className="px-8 py-6 border-b border-[#222]">
        {title && <h3 className="font-display font-medium text-white text-lg tracking-tight">{title}</h3>}
        {subtitle && <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-[0.2em]">{subtitle}</p>}
      </div>
    )}
    <div className={cn(padding ? "p-8" : "p-0")}>
      {children}
    </div>
  </div>
);

const StatCard = ({ label, value, trend, icon: Icon, color, iconColor }: { label: string, value: string, trend?: string, icon: any, color: string, iconColor?: string }) => (
  <Card className="group relative overflow-hidden bg-gradient-to-br from-[#141414] to-[#0a0a0a]">
    <div className={cn("absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500", color)} />
    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-4">
        <div className={cn("p-2 rounded-xl transition-transform duration-500 group-hover:scale-110", color)}>
          <Icon className={cn("w-4 h-4", iconColor || "text-white")} />
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{label}</p>
      </div>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-display font-black text-white leading-none tracking-tight">{value}</h3>
        {trend && (
          <div className={cn(
            "flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-black leading-none", 
            trend.startsWith('+') ? "bg-teal-500/10 text-teal-400" : "bg-rose-500/10 text-rose-400"
          )}>
            <ArrowUpRight className="w-2.5 h-2.5" />
            {trend}
          </div>
        )}
      </div>
    </div>
  </Card>
);

// --- API Terminal Emulator ---

const APITerminal = ({ onCommand }: { onCommand: (cmd: string) => void }) => {
  const [logs, setLogs] = useState([
    { id: 1, text: "PayPulse OS v4.2.0 initialized.", type: 'system', time: '10:00:23' },
    { id: 2, text: "Global Node Cluster: 12 nodes ONLINE.", type: 'system', time: '10:00:24' },
    { id: 3, text: "Ready for payout orchestration...", type: 'system', time: '10:00:25' },
  ]);
  const [input, setInput] = useState('');

  const execute = () => {
    if (!input.trim()) return;
    const newLog = { id: Date.now(), text: `> ${input}`, type: 'input', time: new Date().toLocaleTimeString([], { hour12: false }) };
    setLogs(prev => [...prev, newLog]);
    onCommand(input);
    setInput('');

    // Simulate Processing
    setTimeout(() => {
      let response = "Error: Invalid command sequence.";
      if (input.toLowerCase().startsWith('init ') || input.toLowerCase().includes('payout')) {
        response = "Payout initialized: Route identified via MT-NG Relay. Latency: 210ms.";
      } else if (input.toLowerCase() === 'check nodes') {
        response = "Node Cluster Status: KE-01 (Stable), NG-01 (Stable), ZA-01 (Degraded).";
      }
      setLogs(prev => [...prev, { id: Date.now() + 1, text: response, type: 'response', time: new Date().toLocaleTimeString([], { hour12: false }) }]);
    }, 800);
  };

  return (
    <div className="relative w-full aspect-video bg-[#0a0a0a] rounded-3xl border border-[#222] shadow-2xl overflow-hidden flex flex-col font-mono text-[11px] group">
       <div className="px-6 py-3 bg-[#111] border-b border-[#222] flex items-center justify-between">
          <div className="flex gap-1.5">
             <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
             <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
             <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
          </div>
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
             <Terminal className="w-3 h-3" /> API Debugger Shell
          </span>
       </div>
       
       <div className="flex-1 overflow-y-auto p-6 space-y-2 custom-scrollbar">
          {logs.map((log) => (
            <div key={log.id} className={cn(
              "flex gap-4",
              log.type === 'input' ? "text-white" : log.type === 'system' ? "text-teal-400 opacity-60" : "text-indigo-400"
            )}>
              <span className="opacity-20 shrink-0">{log.time}</span>
              <span className="leading-relaxed">{log.text}</span>
            </div>
          ))}
          <div className="flex gap-4 text-white">
             <span className="opacity-20 shrink-0">--:--:--</span>
             <div className="flex items-center gap-2">
                <span className="text-teal-400">➜</span>
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && execute()}
                  className="bg-transparent border-none focus:ring-0 outline-none w-full"
                  spellCheck={false}
                  autoFocus
                />
             </div>
          </div>
       </div>

       <div className="px-6 py-3 bg-[#0d0d0d] border-t border-[#222] flex items-center justify-between opacity-40">
          <p>Cluster: global-v4</p>
          <p>Auth: Admin (Anita Kerubo)</p>
       </div>
    </div>
  );
};

// --- Views ---

const DashboardView = () => {
  const chartData = [
    { name: '00h', volume: 12000 },
    { name: '04h', volume: 18500 },
    { name: '08h', volume: 45600 },
    { name: '12h', volume: 82100 },
    { name: '16h', volume: 68400 },
    { name: '20h', volume: 32000 },
    { name: '23h', volume: 14000 },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Settlement" value="$2.4M" trend="+22%" icon={Wallet} color="bg-indigo-600" />
        <StatCard label="Active Payouts" value="1,240" trend="+84" icon={ArrowRightLeft} color="bg-teal-600" />
        <StatCard label="System Health" value="99.98%" trend="+0.02%" icon={Activity} iconColor="text-teal-400" color="bg-emerald-600/20" />
        <StatCard label="Nodes Online" value="12/12" trend="stable" icon={Globe} color="bg-blue-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Card title="Traffic Throughput" subtitle="Packets per hour across networks" className="lg:col-span-8 overflow-visible">
          <div className="h-[340px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#222" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#666', fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#666', fontWeight: 600 }}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#111', borderRadius: '16px', border: '1px solid #222', padding: '12px' }}
                  itemStyle={{ fontWeight: 800, fontSize: '12px', color: '#fff' }}
                />
                <Bar dataKey="volume" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Regional Weight" subtitle="Merchant distribution" className="lg:col-span-4">
          <div className="h-[280px] w-full flex items-center justify-center relative mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'East', value: 45 },
                    { name: 'West', value: 35 },
                    { name: 'South', value: 20 },
                  ]}
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill="#6366f1" />
                  <Cell fill="#14b8a6" />
                  <Cell fill="#f43f5e" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
               <h4 className="text-3xl font-display font-black text-white leading-none">45%</h4>
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">East Africa</p>
            </div>
          </div>
          <div className="space-y-4 mt-6">
             {[
               { label: 'East African Hub', color: 'bg-indigo-500', pct: '45%' },
               { label: 'West African Relay', color: 'bg-teal-500', pct: '35%' },
               { label: 'Southern Gateway', color: 'bg-rose-500', pct: '20%' }
             ].map(i => (
               <div key={i.label} className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <div className={cn("w-2 h-2 rounded-full", i.color)} />
                   <span className="text-[11px] font-bold text-slate-400">{i.label}</span>
                 </div>
                 <span className="text-[11px] font-black text-white">{i.pct}</span>
               </div>
             ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Card title="Network Latency" subtitle="Live health monitor" className="lg:col-span-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
              {MOCK_NODES.map(node => (
                <div key={node.id} className="p-6 rounded-3xl bg-[#111] border border-[#222] hover:border-teal-500/20 transition-all flex flex-col gap-4 group">
                   <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-2xl bg-[#0a0a0a] flex items-center justify-center text-slate-500 group-hover:text-teal-400 transition-colors">
                         <Zap className="w-5 h-5" />
                      </div>
                      <div className={cn(
                        "px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest",
                        node.status === 'online' ? "bg-teal-500/10 text-teal-400" : "bg-rose-500/10 text-rose-400"
                      )}>
                        {node.status}
                      </div>
                   </div>
                   <div>
                      <h4 className="text-sm font-bold text-white tracking-tight">{node.name}</h4>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{node.provider}</p>
                   </div>
                   <div className="flex items-end justify-between mt-2">
                      <div>
                        <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Latency</p>
                        <p className="text-xl font-display font-black text-white">{node.latency}ms</p>
                      </div>
                      <div className="flex gap-0.5 h-6">
                         {[0.3, 0.6, 0.4, 0.8, 0.5].map((v, i) => (
                           <div key={i} className="w-1 rounded-t-sm bg-indigo-500/30" style={{ height: `${v * 100}%` }} />
                         ))}
                      </div>
                   </div>
                </div>
              ))}
            </div>
        </Card>
      </div>
    </div>
  );
};

const MerchantListView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filtered = useMemo(() => 
    MOCK_MERCHANTS.filter(m => m.businessName.toLowerCase().includes(searchTerm.toLowerCase()) || m.region.toLowerCase().includes(searchTerm.toLowerCase())),
    [searchTerm]
  );

  return (
    <Card className="min-h-[600px] flex flex-col p-0">
      <div className="p-8 border-b border-[#222] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-display font-black text-white tracking-tight">Merchant Liquidity</h2>
          <p className="text-[10px] font-bold text-slate-510 uppercase tracking-[0.2em] mt-1">Directory of 1.2k connected distributors</p>
        </div>
        <div className="flex gap-3">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-teal-400 transition-colors" />
            <input 
              type="text" 
              placeholder="Search by name or region..." 
              className="pl-11 pr-6 py-3 border border-[#222] bg-[#0d0d0d] rounded-2xl text-sm font-medium text-white placeholder:text-slate-700 focus:ring-4 focus:ring-teal-500/10 focus:bg-white/5 focus:border-teal-500/30 outline-none w-full md:w-80 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-[#222] text-[10px] text-slate-510 uppercase tracking-[0.2em] font-black">
              <th className="py-6 px-8">Merchant Channel</th>
              <th className="py-6">Geo-Relay</th>
              <th className="py-6">Settled Volume</th>
              <th className="py-6">Liquidity</th>
              <th className="py-6 pr-8 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222]">
            {filtered.map((m) => (
              <tr key={m.id} className="group hover:bg-[#181818] transition-colors cursor-pointer">
                <td className="py-6 px-8">
                  <div className="flex items-center gap-4">
                    <img src={m.avatar} alt={m.businessName} className="w-12 h-12 rounded-2xl border-4 border-[#1c1c1c] shadow-lg group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0" />
                    <div>
                      <h4 className="text-sm font-bold text-white tracking-tight">{m.businessName}</h4>
                      <p className="text-[10px] text-teal-500 font-bold uppercase tracking-widest mt-0.5">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-6 px-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                    <Globe className="w-3.5 h-3.5 text-slate-600" />
                    {m.region}
                  </div>
                </td>
                <td className="py-6">
                  <div className="flex flex-col gap-1.5">
                    <p className="text-sm font-black text-white">${(m.totalSettled / 1000).toFixed(1)}k</p>
                    <div className="w-32 h-1 bg-[#222] rounded-full overflow-hidden">
                       <div className="bg-teal-400 h-full" style={{ width: `${Math.min(100, m.totalSettled / 10000)}%` }} />
                    </div>
                  </div>
                </td>
                <td className="py-6">
                   <div className={cn(
                     "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest",
                     m.liquidityStatus === 'healthy' ? "bg-teal-500/10 text-teal-400" : "bg-rose-500/10 text-rose-400"
                   )}>
                     <div className={cn("w-1 h-1 rounded-full", m.liquidityStatus === 'healthy' ? "bg-teal-400" : "bg-rose-400")} />
                     {m.liquidityStatus}
                   </div>
                </td>
                <td className="py-6 pr-8 text-right">
                  <button className="px-5 py-2.5 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-teal-400 hover:shadow-xl hover:shadow-teal-500/20 transition-all duration-300">
                    Settle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

const DeveloperDocsView = () => {
  const [activeCode, setActiveCode] = useState('payout');

  const snippets: Record<string, string> = {
    payout: `// Initialize Managed Payout Sequence
const payout = await PayPulse.payouts.create({
  merchantId: "M-771",
  destination: {
    type: "MOBILE_MONEY",
    number: "+254711000888",
    network: "SAFARICOM"
  },
  amount: 45000,
  currency: "KES",
  webhookUrl: "https://merch.ops/pay-callback"
});

// PayPulse will automatically select the lowest-latency node
// and handle any currency conversion internally.`,
    webhook: `// Payout Webhook Handler
app.post('/paypulse/webhooks', (req, res) => {
  const { event, payload } = req.body;

  if (event === 'PAYOUT.SETTLED') {
    // Update internal ledgers
    ledger.complete(payload.txId);
    
    // Notify merchant
    notif.send(payload.merchantId, 'Funds arrived.');
  }

  res.status(200).send('ACK');
});`
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-20">
      <div className="space-y-6">
        <Card title="Orchestration API" subtitle="Payout and settlement endpoints" className="border-l-4 border-l-teal-500">
           <div className="space-y-4 mt-6">
             {[
               { m: 'POST', p: '/v1/payouts/init', d: 'Initiate a cross-border payout sequence.' },
               { m: 'GET', p: '/v1/merchants/:id/balance', d: 'Get real-time liquidity status for a merchant.' },
               { m: 'POST', p: '/v1/nodes/relay', d: 'Force a manual node relay for debugging.' }
             ].map(ep => (
               <div key={ep.p} className="p-4 bg-[#0d0d0d] rounded-2xl group border border-transparent hover:border-[#333] transition-all">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[9px] font-black text-teal-400 px-2 py-1 bg-teal-500/10 rounded">{ep.m}</span>
                    <code className="text-sm text-white font-mono">{ep.p}</code>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">{ep.d}</p>
               </div>
             ))}
           </div>
        </Card>

        <Card title="Implementation Console" subtitle="Production logic snippets" className="border-l-4 border-l-indigo-600">
           <div className="flex gap-2 mb-6">
              {Object.keys(snippets).map(key => (
                <button 
                  key={key}
                  onClick={() => setActiveCode(key)}
                  className={cn(
                    "px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all",
                    activeCode === key ? "bg-teal-500 text-black" : "bg-[#111] text-slate-500 hover:text-white"
                  )}
                >
                   {key}.ts
                </button>
              ))}
           </div>
           <div className="relative">
              <pre className="p-6 bg-[#0a0a0a] rounded-2xl text-[11px] font-mono text-teal-200/80 overflow-x-auto h-[340px] leading-relaxed custom-scrollbar border border-[#222]">
                {snippets[activeCode]}
              </pre>
              <div className="absolute top-4 right-4 px-2 py-1 bg-teal-500/20 text-teal-400 rounded text-[8px] font-black uppercase tracking-widest">TS / NODE</div>
           </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card title="Infrastructure State" subtitle="Real-time event proxy log">
           <div className="space-y-4 mt-4 h-[500px] overflow-y-auto custom-scrollbar pr-2">
              {MOCK_PAYOUTS.map((p, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={p.id} 
                  className="p-5 rounded-2xl bg-[#0d0d0d] border border-[#222] hover:border-teal-500/20 transition-all flex items-center justify-between"
                >
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#141414] flex items-center justify-center text-indigo-400">
                         <Coins className="w-5 h-5" />
                      </div>
                      <div>
                         <p className="text-[10px] font-black text-teal-400 uppercase tracking-widest leading-none mb-1.5">{p.id}</p>
                         <h4 className="text-sm font-bold text-white tracking-tight">{p.merchantName}</h4>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-sm font-black text-white">{p.currency} {p.amount.toLocaleString()}</p>
                      <p className="text-[10px] font-bold text-slate-600 uppercase mt-1 tracking-widest">{p.network}</p>
                   </div>
                </motion.div>
              ))}
              
              <div className="mt-8 pt-6 border-t border-[#222]">
                 <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2 mb-4">
                    <Activity className="w-3 h-3 text-teal-400" /> Relay Diagnostics
                 </h4>
                 <div className="p-4 bg-rose-500/5 rounded-2xl border border-rose-500/10">
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-[9px] font-black text-rose-400 uppercase px-2 py-0.5 bg-rose-500/10 rounded">Circuit_Break</span>
                       <span className="text-[9px] font-mono text-rose-400/50">12:04:22</span>
                    </div>
                    <p className="text-[11px] text-rose-300 font-medium leading-relaxed opacity-70">
                       ZA-01 (Joburg Relay) reporting high tail latency (450ms). Routing all South-bound traffic via Submarine Pipe #4.
                    </p>
                 </div>
              </div>
           </div>
        </Card>

        <Card className="bg-indigo-600 text-white border-0 shadow-2xl relative overflow-hidden group">
           <Globe className="absolute -right-8 -bottom-8 w-48 h-48 opacity-10 group-hover:rotate-12 transition-transform duration-1000" />
           <div className="relative z-10 space-y-6">
              <div>
                 <h4 className="text-2xl font-display font-black tracking-tight leading-none">Security Core</h4>
                 <p className="text-xs font-bold opacity-60 uppercase tracking-widest mt-2">Zero-Trust Settlement</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 bg-white/10 rounded-2xl border border-white/10 flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-teal-300" />
                    <div>
                       <p className="text-[10px] font-bold opacity-60 uppercase">AES-256</p>
                       <p className="text-xs font-black">Encrypted</p>
                    </div>
                 </div>
                 <div className="p-4 bg-white/10 rounded-2xl border border-white/10 flex items-center gap-3">
                    <LockKeyhole className="w-5 h-5 text-teal-300" />
                    <div>
                       <p className="text-[10px] font-bold opacity-60 uppercase">AUTH_V2</p>
                       <p className="text-xs font-black">Verified</p>
                    </div>
                 </div>
              </div>
           </div>
        </Card>
      </div>
    </div>
  );
};

// --- Main Layout ---

const LandingPage = ({ onEnter }: { onEnter: () => void }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-teal-500/30">
      <nav className="flex items-center justify-between px-8 py-6 md:px-16 fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-500 rounded-2xl flex items-center justify-center text-black shadow-xl shadow-teal-500/20">
            <Globe className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight uppercase text-white">PayPulse</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
          <button onClick={() => scrollTo('routing')} className="hover:text-teal-400 transition-colors uppercase cursor-pointer">Dynamic Routing</button>
          <button onClick={() => scrollTo('liquidity')} className="hover:text-teal-400 transition-colors uppercase cursor-pointer">Liquidity</button>
          <button onClick={() => scrollTo('api')} className="hover:text-teal-400 transition-colors uppercase cursor-pointer">Orchestration API</button>
        </div>
        <button 
          onClick={onEnter}
          className="bg-white text-black px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-teal-400 transition-all shadow-xl shadow-teal-500/10"
        >
          Portal Console
        </button>
      </nav>

      <div className="pt-48 pb-20 px-8 md:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 rounded-full border border-teal-500/20">
              <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(20,184,166,0.6)]" />
              <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">v2.4 Live • Global Settlement Network</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display font-black text-white leading-[0.95] tracking-tighter">
              Orchestrate <span className="bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">Global</span> Payouts.
            </h1>
            <p className="text-lg text-slate-400 font-medium max-w-xl leading-relaxed">
              The unified API for cross-border liquidity. Bridge mobile money, bank rails, and digital assets through a single zero-trust orchestration layer.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={onEnter}
                className="bg-teal-500 text-black px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-teal-400 shadow-2xl shadow-teal-500/20 transition-all flex items-center gap-3 active:scale-95"
              >
                Access Portal <ArrowUpRight className="w-5 h-5" />
              </button>
              <button className="px-10 py-5 rounded-[2rem] font-bold text-sm uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-all">
                Read Specs
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
             <div className="absolute inset-0 bg-teal-500/10 blur-[120px] rounded-full" />
             <APITerminal onCommand={(c) => console.log('DEBUG:', c)} />
          </motion.div>
        </div>

        <section id="routing" className="py-48 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
           <div className="space-y-8 order-2 md:order-1">
              <div className="w-14 h-14 bg-teal-500/10 rounded-2xl flex items-center justify-center text-teal-400 border border-teal-500/20">
                 <Zap className="w-7 h-7" />
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter leading-none">Dynamic Node Routing</h2>
              <p className="text-lg text-slate-400 font-medium leading-relaxed">
                PayPulse automatically routes every payout through the lowest-latency regional node. Ensure 99.9% success rates even during peak regional volatility.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                 {[
                   { label: "Relay Latency", val: "12ms" },
                   { label: "SLA Guarantee", val: "99.98%" }
                 ].map(stat => (
                   <div key={stat.label}>
                      <p className="text-4xl font-display font-black text-white">{stat.val}</p>
                      <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-2">{stat.label}</p>
                   </div>
                 ))}
              </div>
           </div>
           <div className="bg-[#0a0a0a] rounded-[3rem] aspect-square flex items-center justify-center border border-white/5 order-1 md:order-2 overflow-hidden shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="text-center space-y-4">
                 <div className="flex justify-center gap-1">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-1.5 h-16 bg-teal-500/20 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />)}
                 </div>
                 <p className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">Network Throughput Active</p>
              </div>
           </div>
        </section>

        <section id="liquidity" className="py-48 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
           <div className="bg-[#0a0a0a] rounded-[3rem] aspect-square flex items-center justify-center border border-white/5 overflow-hidden shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              <div className="relative z-10 p-12 w-full h-full flex flex-col justify-between">
                 <div className="flex justify-between">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white"><ShieldCheck className="w-6 h-6" /></div>
                    <div className="text-right">
                       <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">System Load</p>
                       <p className="text-xl font-black text-white">LOW</p>
                    </div>
                 </div>
                 <div className="space-y-4">
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden"><motion.div className="h-full bg-teal-400" initial={{ width: 0 }} whileInView={{ width: '85%' }} viewport={{ once: true }} /></div>
                    <div className="h-2 w-4/5 bg-white/5 rounded-full overflow-hidden"><motion.div className="h-full bg-indigo-400" initial={{ width: 0 }} whileInView={{ width: '60%' }} viewport={{ once: true }} /></div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Cross-Network Sync [88%]</p>
                 </div>
              </div>
           </div>
           <div className="space-y-8">
              <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                 <Activity className="w-7 h-7" />
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter leading-none">Global Liquidity Pools</h2>
              <p className="text-lg text-slate-400 font-medium leading-relaxed">
                Connect your business to Tier-1 liquidity providers across every continent. Standardize settlement windows and eliminate the complexity of holding multiple local currencies.
              </p>
              <ul className="space-y-4 pt-4">
                 {[
                   "Zero-latency currency conversion",
                   "Real-time liquidity monitoring",
                   "Multi-region compliance shielding"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-teal-500/10 flex items-center justify-center border border-teal-500/20">
                        <CheckCircle2 className="w-3 h-3 text-teal-400" />
                      </div>
                      {item}
                   </li>
                 ))}
              </ul>
           </div>
        </section>

        <section id="api" className="py-48 border-t border-white/5">
           <div className="text-center max-w-3xl mx-auto space-y-4 mb-24">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-teal-400 mx-auto border border-white/10">
                 <Code2 className="w-7 h-7" />
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tighter">Developer First OS</h2>
              <p className="text-lg text-slate-500 font-medium">Extend the world's most powerful settlement engine with a single SDK.</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {[
                { title: "Direct Payouts", desc: "Push funds to mobile wallets or bank accounts with a single POST request." },
                { title: "Relay Webhooks", desc: "Get real-time updates on settlement status and node health transitions." },
                { title: "Shield Auth", desc: "Military-grade encryption for all API interactions with rotating key support." }
              ].map((item, i) => (
                <div key={i} className="p-10 bg-[#0a0a0a] rounded-[2.5rem] border border-white/5 hover:border-teal-500/20 transition-all group">
                   <h3 className="text-xl font-display font-black text-white mb-4 uppercase tracking-tight group-hover:text-teal-400 transition-colors">{item.title}</h3>
                   <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
           </div>
        </section>
      </div>

      <footer className="py-24 border-t border-white/5 text-center bg-[#050505] px-8">
        <div className="flex items-center justify-center gap-3 opacity-20 grayscale-0 mb-8">
          <Globe className="w-6 h-6 text-teal-400" />
          <span className="font-display font-bold text-2xl uppercase tracking-tighter text-white">PayPulse</span>
        </div>
        <p className="text-[10px] font-bold text-slate-610 uppercase tracking-[0.4em]">© 2026 PAYPULSE ORCHESTRATION. LONDON / SINGAPORE / NAIROBI.</p>
      </footer>
    </div>
  );
};

const MarketplacePortal = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'merchants' | 'terminal' | 'docs'>('dashboard');
  const [showNotification, setShowNotification] = useState(false);
  const [processingPayouts, setProcessingPayouts] = useState(false);

  const handleDispatch = () => {
    setProcessingPayouts(true);
    setTimeout(() => {
      setProcessingPayouts(false);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-teal-500/30">
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] bg-teal-500 text-black px-8 py-4 rounded-[2rem] shadow-2xl flex items-center gap-4 border border-white/10 backdrop-blur-xl"
          >
            <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-teal-400" />
            </div>
            <span className="font-black text-sm uppercase tracking-tight">Logistics Relay Synced Successfully.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed top-0 left-0 right-0 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 z-40 px-8 py-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
           <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-500 rounded-[1.25rem] flex items-center justify-center text-black shadow-xl shadow-teal-500/10 group">
                  <Globe className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </div>
                <h1 className="font-display font-bold text-xl tracking-tight uppercase text-white">PayPulse</h1>
              </div>

              <div className="hidden lg:flex items-center gap-1">
                <SidebarItem icon={LayoutDashboard} label="Network Ops" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
                <SidebarItem icon={Users} label="Liquidity" active={activeTab === 'merchants'} onClick={() => setActiveTab('merchants')} />
                <SidebarItem icon={Terminal} label="API Debug" active={activeTab === 'terminal'} onClick={() => setActiveTab('terminal')} />
                <SidebarItem icon={Code2} label="Specs" active={activeTab === 'docs'} onClick={() => setActiveTab('docs')} />
              </div>
           </div>

           <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end mr-4">
                 <p className="text-[10px] font-black text-white leading-none">System Admin</p>
                 <p className="text-[9px] text-teal-400 font-bold uppercase tracking-widest mt-1">Console Access Verified</p>
              </div>
              <button className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-teal-400 hover:border-teal-400/30 transition-all">
                <Bell className="w-5 h-5" />
              </button>
              <button 
                onClick={() => window.location.reload()}
                className="px-6 py-2.5 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-teal-400 transition-all shadow-xl shadow-white/5"
              >
                Exit
              </button>
           </div>
        </div>
      </nav>

      <main className="pt-28 pb-20 px-8 lg:px-12 max-w-[1600px] mx-auto w-full flex flex-col gap-10">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
           <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 rounded-full border border-teal-500/20">
                 <div className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(20,184,166,0.6)]" />
                 <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">Orchestration OS Active</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-display font-black text-white tracking-tighter">
                {activeTab === 'dashboard' && "Global Orchestration"}
                {activeTab === 'merchants' && "Merchant Channels"}
                {activeTab === 'terminal' && "Real-time Relay Console"}
                {activeTab === 'docs' && "Infrastructure Specs"}
              </h1>
              <p className="text-slate-500 font-medium max-w-2xl">
                 Operational visibility across the active PayPulse settlement matrix.
              </p>
           </div>

           <div className="flex gap-4">
              <div className="px-6 py-4 bg-[#111] border border-[#222] rounded-3xl flex items-center gap-6 shadow-sm">
                 <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Global Relay</p>
                    <p className="text-sm font-black text-teal-400 mt-1">HEALTHY</p>
                 </div>
                 <div className="w-px h-8 bg-[#222]" />
                 <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Latency Avg</p>
                    <p className="text-sm font-black text-white mt-1">14ms</p>
                 </div>
              </div>

              <button 
                onClick={handleDispatch}
                disabled={processingPayouts}
                className={cn(
                  "px-8 py-4 rounded-[1.75rem] font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-2xl flex items-center gap-3",
                  processingPayouts 
                    ? "bg-white/5 text-slate-600 border border-white/5" 
                    : "bg-white text-black hover:bg-teal-400 active:scale-95"
                )}
              >
                {processingPayouts ? (
                  <div className="w-4 h-4 border-2 border-slate-600 border-t-slate-400 rounded-full animate-spin" />
                ) : (
                  <ArrowRightLeft className="w-5 h-5" />
                )}
                {processingPayouts ? "Relaying..." : "Force Node Sync"}
              </button>
           </div>
        </header>

        <div className="w-full">
           <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               transition={{ duration: 0.4, ease: "circOut" }}
             >
               {activeTab === 'dashboard' && <DashboardView />}
               {activeTab === 'merchants' && <MerchantListView />}
               {activeTab === 'docs' && <DeveloperDocsView />}
               {activeTab === 'terminal' && <APITerminal onCommand={(c) => console.log('DEBUG:', c)} />}
             </motion.div>
           </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

const LoginPage = ({ onLogin, onBack }: { onLogin: () => void, onBack: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 font-sans selection:bg-teal-500/30">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="bg-[#0d0d0d] rounded-[32px] p-8 md:p-12 shadow-2xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-teal-500" />
          
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-teal-500 rounded-2xl flex items-center justify-center text-black shadow-lg shadow-teal-500/20 mb-6 font-display">
              <Globe className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-black text-white tracking-tighter uppercase mb-2">PayPulse Cloud</h1>
            <p className="text-sm text-slate-500 text-center font-medium">Orchestration Control Panel</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-widest ml-1">Identity UID</label>
              <div className="relative">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@paypulse.network"
                  className="w-full pl-4 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-medium text-white placeholder:text-slate-700 focus:ring-4 focus:ring-teal-500/10 focus:bg-white/5 focus:border-teal-500/30 outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-widest ml-1">Access Key</label>
              <div className="relative">
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-4 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-medium text-white placeholder:text-slate-700 focus:ring-4 focus:ring-teal-500/10 focus:bg-white/5 focus:border-teal-500/30 outline-none transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-400 transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <>Initialize Session <ChevronRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-[10px] font-bold text-slate-600 leading-relaxed px-4 uppercase tracking-widest">
              Restricted infrastructure. Authentication monitored by PayPulse Guard.
            </p>
          </div>
        </div>

        <button 
          onClick={onBack}
          className="mt-8 mx-auto flex items-center gap-2 text-slate-600 hover:text-white font-bold text-[10px] uppercase tracking-widest transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to network
        </button>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<'landing' | 'login' | 'app'>('landing');

  if (view === 'landing') return <LandingPage onEnter={() => setView('login')} />;
  if (view === 'login') return <LoginPage onLogin={() => setView('app')} onBack={() => setView('landing')} />;

  return (
    <div className="min-h-screen bg-[#050505]">
      <MarketplacePortal />
      
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #333;
          border-radius: 10px;
        }
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;600;800;900&family=JetBrains+Mono:wght@400;700&display=swap');
        :root {
          --font-sans: 'Plus Jakarta Sans', system-ui, sans-serif;
          --font-display: 'Outfit', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }
        h1, h2, h3, h4, .font-display {
          font-family: var(--font-display);
        }
        body {
          font-family: var(--font-sans);
          background: #050505;
          color: white;
        }
      `}</style>
    </div>
  );
}
