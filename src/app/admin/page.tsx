"use client"

import { Sidebar } from "@/components/dashboard/Sidebar"
import { StatCard } from "@/components/dashboard/StatCard"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { 
  Activity, 
  Database, 
  ShieldCheck, 
  TrendingUp,
  RefreshCw,
  Gauge,
  Terminal,
  Cpu,
  History
} from "lucide-react"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts"

const perfData = [
  { time: '10:00', latency: 45, accuracy: 98.2, drift: 0.001 },
  { time: '11:00', latency: 48, accuracy: 98.4, drift: 0.002 },
  { time: '12:00', latency: 120, accuracy: 97.9, drift: 0.005 },
  { time: '13:00', latency: 42, accuracy: 98.5, drift: 0.003 },
  { time: '14:00', latency: 55, accuracy: 98.6, drift: 0.002 },
  { time: '15:00', latency: 49, accuracy: 98.8, drift: 0.001 },
]

const logs = [
  { id: 1, type: 'info', msg: 'Model drift check complete. Index within bounds.', time: '2m ago' },
  { id: 2, type: 'warning', msg: 'Latency spike detected in US-EAST-1 cluster.', time: '15m ago' },
  { id: 3, type: 'success', msg: 'New weight ensemble v2.4.2 deployment staged.', time: '1h ago' },
  { id: 4, type: 'info', msg: 'System heartbeat: 14 active nodes streaming.', time: '2h ago' },
]

export default function AdminPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8 md:p-12 subtle-scroll relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[150px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto space-y-12">
          <header className="flex items-center justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-primary text-[10px] font-black uppercase tracking-[0.4em]">
                <div className="h-px w-8 bg-primary/30" />
                Fleet Analytics Engine
              </div>
              <h1 className="font-headline text-5xl font-black text-white tracking-tighter flex items-center gap-4">
                Monitoring
              </h1>
            </div>
            <button className="px-6 py-3.5 bg-white/[0.04] border border-white/10 text-white rounded-2xl text-[11px] font-black flex items-center gap-3 hover:bg-white/10 transition-all uppercase tracking-widest">
              <RefreshCw className="h-4 w-4" />
              Retrain Weights
            </button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard 
              index={0}
              title="Active Model" 
              value="v2.4.1-dist" 
              description="XGBoost Ensemble 1.2M"
              icon={Database}
            />
            <StatCard 
              index={1}
              title="Avg Latency" 
              value="48ms" 
              description="End-to-end inference time"
              icon={Gauge}
              trend={{ value: "-4ms", positive: true }}
            />
            <StatCard 
              index={2}
              title="Drift Index" 
              value="0.002" 
              description="Data distribution stability"
              icon={TrendingUp}
              trend={{ value: "Stable", positive: true }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 glass-card rounded-[2.5rem] p-10 premium-border"
            >
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight">System Performance</h3>
                  <p className="text-[13px] text-muted-foreground font-medium mt-1">Cross-cluster inference convergence tracking</p>
                </div>
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Accuracy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Latency</span>
                  </div>
                </div>
              </div>
              
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={perfData}>
                    <defs>
                      <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#ffffff05" />
                    <XAxis 
                      dataKey="time" 
                      stroke="#4b5563" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                      dy={10}
                    />
                    <YAxis 
                      stroke="#4b5563" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0F1117', border: '1px solid #374151', borderRadius: '16px' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="accuracy" 
                      stroke="#8B5CF6" 
                      strokeWidth={3} 
                      fill="url(#colorAcc)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="latency" 
                      stroke="#10b981" 
                      strokeWidth={3} 
                      dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-[2.5rem] p-8 premium-border flex flex-col"
            >
              <div className="flex items-center gap-3 mb-10">
                <Terminal className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-black text-white tracking-tight">System Logs</h3>
              </div>
              
              <div className="space-y-4 flex-1 overflow-y-auto subtle-scroll pr-2 font-mono">
                {logs.map((log) => (
                  <div key={log.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:bg-white/[0.04] transition-all">
                    <div className="flex items-center justify-between">
                      <span className={cn(
                        "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded",
                        log.type === 'info' ? 'bg-blue-500/10 text-blue-400' : log.type === 'warning' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'
                      )}>
                        {log.type}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{log.time}</span>
                    </div>
                    <p className="text-[12px] text-slate-300 leading-relaxed">{log.msg}</p>
                  </div>
                ))}
              </div>

              <button className="mt-8 w-full py-4 bg-white/[0.03] border border-white/5 text-[10px] font-black text-white rounded-xl uppercase tracking-widest hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                <History className="h-3.5 w-3.5" />
                Full Audit Trail
              </button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'CPU Usage', val: '14.2%', icon: Cpu },
              { label: 'F1 Score', val: '0.992', icon: ShieldCheck },
              { label: 'Drift Det.', val: 'Passed', icon: Activity },
              { label: 'Sync Status', val: 'Healthy', icon: RefreshCw }
            ].map((metric, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * i }}
                key={metric.label}
                className="glass-card rounded-2xl p-6 border border-white/5 flex items-center gap-5"
              >
                <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <metric.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{metric.label}</p>
                  <p className="text-xl font-black text-white mt-0.5">{metric.val}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[13px] font-medium text-emerald-200/80">All global inference nodes are broadcasting within expected latency parameters.</p>
            </div>
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Operational</span>
          </div>
        </div>
      </main>
    </div>
  )
}
