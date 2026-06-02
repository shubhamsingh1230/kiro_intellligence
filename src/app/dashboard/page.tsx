"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { StatCard } from "@/components/dashboard/StatCard"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { 
  AlertTriangle, 
  Printer, 
  Layers, 
  Sparkles,
  Zap,
  ArrowUpRight,
  RefreshCw
} from "lucide-react"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts"

const initialData = [
  { name: '08:00', risk: 12, performance: 88 },
  { name: '10:00', risk: 19, performance: 82 },
  { name: '12:00', risk: 15, performance: 85 },
  { name: '14:00', risk: 8, performance: 92 },
  { name: '16:00', risk: 22, performance: 78 },
  { name: '18:00', risk: 14, performance: 86 },
  { name: '20:00', risk: 10, performance: 90 },
]

export default function DashboardPage() {
  const [data, setData] = useState(initialData)
  const [health, setHealth] = useState(99.9)

  // Live telemetry simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setHealth(h => Math.max(98.5, Math.min(99.9, h + (Math.random() - 0.5) * 0.1)))
      setData(prev => {
        const newData = [...prev.slice(1), { 
          name: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          risk: Math.floor(Math.random() * 25) + 5,
          performance: Math.floor(Math.random() * 15) + 80
        }]
        return newData
      })
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-[#020203]">
      <div className="fixed inset-0 noise-bg z-50 pointer-events-none opacity-[0.03]" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto subtle-scroll relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] pointer-events-none -z-10" />
        
        <div className="max-w-[1600px] mx-auto p-6 md:p-10 space-y-12">
          <header className="flex items-end justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.25em]">
                <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                Live Fleet Sync
              </div>
              <h1 className="font-headline text-5xl font-black text-white tracking-tighter">Command</h1>
            </div>
            
            <div className="hidden md:flex items-center gap-4 glass-card px-5 py-3 rounded-2xl">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-9 w-9 rounded-full border-2 border-[#020203] overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer">
                    <img src={`https://picsum.photos/seed/${i + 40}/36/36`} alt="avatar" />
                  </div>
                ))}
              </div>
              <div className="text-left border-l border-white/10 pl-5">
                <p className="text-[12px] font-black text-white leading-none">Fleet Active</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1.5">14 nodes broadcasting</p>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              index={0}
              title="Global Health" 
              value={`${health.toFixed(1)}%`} 
              description="Aggregate telemetry stability"
              icon={Zap}
              trend={{ value: "+0.1%", positive: true }}
            />
            <StatCard 
              index={1}
              title="Active Nodes" 
              value="14" 
              description="Live hardware streaming"
              icon={Printer}
            />
            <StatCard 
              index={2}
              title="Yield Saved" 
              value="18.5kg" 
              description="Prevented material waste"
              icon={Layers}
              trend={{ value: "+12%", positive: true }}
            />
            <StatCard 
              index={3}
              title="Anomaly Alerts" 
              value="0" 
              description="Zero critical events detected"
              icon={AlertTriangle}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, type: "spring", damping: 20 }}
              className="lg:col-span-8 glass-card rounded-[2.5rem] p-10 flex flex-col premium-border overflow-hidden"
            >
              <div className="flex items-center justify-between mb-16">
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-white tracking-tight">Failure Risk Matrix</h3>
                  <p className="text-[14px] text-muted-foreground font-medium">Predictive cross-fleet aggregate telemetry</p>
                </div>
                <div className="hidden sm:flex gap-2 p-1 bg-white/[0.03] border border-white/[0.05] rounded-xl">
                  {['24H', '7D', '30D'].map((p) => (
                    <button key={p} className={cn(
                      "px-4 py-2 rounded-lg text-[10px] font-black tracking-widest transition-all",
                      p === '24H' ? "bg-white/[0.08] text-white" : "text-muted-foreground hover:text-white"
                    )}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="#ffffff05" />
                    <XAxis 
                      dataKey="name" 
                      stroke="#4b5563" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                      dy={15}
                    />
                    <YAxis 
                      stroke="#4b5563" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip 
                      cursor={{ stroke: '#8B5CF6', strokeWidth: 1, strokeDasharray: '4 4' }}
                      contentStyle={{ 
                        backgroundColor: '#0A0A0B', 
                        border: '1px solid rgba(255,255,255,0.1)', 
                        borderRadius: '16px',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="risk" 
                      stroke="#8B5CF6" 
                      strokeWidth={4}
                      fillOpacity={1} 
                      fill="url(#colorRisk)" 
                      animationDuration={1000}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <div className="lg:col-span-4 space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, type: "spring", damping: 20 }}
                className="glass-card rounded-[2.5rem] p-8 flex flex-col premium-border h-full relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                
                <div className="mb-10">
                  <h3 className="text-xl font-black text-white tracking-tight">Active Intelligence</h3>
                  <p className="text-[11px] text-muted-foreground uppercase font-black tracking-widest mt-2">Streaming Analysis</p>
                </div>
                
                <div className="space-y-5 flex-1 overflow-y-auto subtle-scroll pr-2">
                  {[
                    { type: 'critical', msg: 'Layer shift vector detected', node: 'Node-04', time: '1m ago' },
                    { type: 'warning', msg: 'Extrusion slip predicted', node: 'Node-12', time: '12m ago' },
                    { type: 'info', msg: 'System calibration complete', node: 'Node-08', time: '1h ago' },
                    { type: 'info', msg: 'Fleet firmware update staged', node: 'Core', time: '3h ago' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-5 rounded-[1.5rem] bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.05] hover:border-white/[0.08] transition-all cursor-pointer group">
                      <div className={cn(
                        "mt-2 h-2 w-2 rounded-full shrink-0 shadow-lg",
                        item.type === 'critical' ? "bg-rose-500 shadow-rose-500/50" : item.type === 'warning' ? "bg-amber-500 shadow-amber-500/50" : "bg-primary shadow-primary/50"
                      )} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-[13px] font-black text-white leading-tight">{item.msg}</p>
                          <ArrowUpRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0" />
                        </div>
                        <div className="flex items-center gap-3">
                          <p className="text-[10px] text-primary font-black uppercase tracking-widest">{item.node}</p>
                          <div className="h-1 w-1 rounded-full bg-white/10" />
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{item.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="mt-10 w-full py-5 text-[10px] font-black text-white bg-white/[0.04] rounded-2xl border border-white/[0.08] hover:bg-white/[0.08] transition-all uppercase tracking-[0.3em] flex items-center justify-center gap-3">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Fleet Overview
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
