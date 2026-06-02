"use client"

import { Sidebar } from "@/components/dashboard/Sidebar"
import { StatCard } from "@/components/dashboard/StatCard"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { 
  AlertTriangle, 
  Printer, 
  Layers, 
  ChevronRight,
  Sparkles,
  Zap,
  Activity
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

const data = [
  { name: 'Mon', risk: 12, performance: 88 },
  { name: 'Tue', risk: 19, performance: 82 },
  { name: 'Wed', risk: 15, performance: 85 },
  { name: 'Thu', risk: 8, performance: 92 },
  { name: 'Fri', risk: 22, performance: 78 },
  { name: 'Sat', risk: 14, performance: 86 },
  { name: 'Sun', risk: 10, performance: 90 },
]

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto subtle-scroll relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[160px] pointer-events-none -z-10" />
        
        <div className="max-w-[1600px] mx-auto p-12 space-y-16">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="space-y-2">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.4em]"
              >
                <Activity className="h-3 w-3" />
                Fleet Control v2.4
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-headline text-5xl font-black text-white tracking-tight"
              >
                Infrastructure Console
              </motion.h1>
            </div>
            
            <div className="flex items-center gap-6 glass-card px-6 py-3 rounded-2xl border-white/10">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-background bg-white/5 overflow-hidden ring-4 ring-primary/5">
                    <img src={`https://picsum.photos/seed/${i + 50}/40/40`} alt="avatar" />
                  </div>
                ))}
              </div>
              <div className="text-left border-l border-white/10 pl-6">
                <p className="text-xs font-bold text-white">Eng Node Active</p>
                <p className="text-[10px] text-primary font-black uppercase tracking-widest">3 active users</p>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard 
              index={0}
              title="Fleet Health" 
              value="99.8%" 
              description="Aggregate real-time stability score"
              icon={Zap}
              trend={{ value: "+0.2%", positive: true }}
            />
            <StatCard 
              index={1}
              title="Active Nodes" 
              value="14/14" 
              description="All units broadcasting telemetry"
              icon={Printer}
            />
            <StatCard 
              index={2}
              title="Yield Recovery" 
              value="12.4kg" 
              description="Material waste prevented"
              icon={Layers}
              trend={{ value: "+8%", positive: true }}
            />
            <StatCard 
              index={3}
              title="System Alerts" 
              value="0" 
              description="No integrity breaches detected"
              icon={AlertTriangle}
              className="border-emerald-500/20 shadow-emerald-500/5"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-8 glass-card rounded-[2.5rem] p-12 flex flex-col premium-border"
            >
              <div className="flex items-center justify-between mb-16">
                <div>
                  <h3 className="text-3xl font-black text-white tracking-tight">Failure Vector Risk</h3>
                  <p className="text-sm text-muted-foreground font-medium mt-1">Cross-fleet aggregate predictive failure metrics</p>
                </div>
                <div className="flex gap-3">
                  {['24H', '7D', '30D'].map((p) => (
                    <button key={p} className="px-4 py-2 rounded-xl text-[10px] font-black text-muted-foreground border border-white/5 hover:border-white/10 hover:text-white transition-all tracking-[0.2em]">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="h-[450px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                    <XAxis 
                      dataKey="name" 
                      stroke="#4b5563" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      dy={20}
                    />
                    <YAxis 
                      stroke="#4b5563" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0A0A0B', 
                        border: '1px solid rgba(255,255,255,0.1)', 
                        borderRadius: '20px',
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 25px 50px rgba(0,0,0,0.8)'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="risk" 
                      stroke="#8B5CF6" 
                      strokeWidth={5}
                      fillOpacity={1} 
                      fill="url(#colorRisk)" 
                      animationDuration={2500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <div className="lg:col-span-4 space-y-10 flex flex-col">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card rounded-[2.5rem] p-10 flex-1 premium-border"
              >
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-black text-white tracking-tight">Intelligence Feed</h3>
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                
                <div className="space-y-6">
                  {[
                    { type: 'critical', msg: 'Layer shift vector detected: Node-04', time: '1m ago' },
                    { type: 'warning', msg: 'Z-Axis recalibration recommended', time: '45m ago' },
                    { type: 'info', msg: 'Fleet sync successful (v2.44)', time: '3h ago' }
                  ].map((item, idx) => (
                    <div key={idx} className="group relative flex gap-5 p-6 rounded-3xl bg-white/[0.01] border border-white/[0.03] hover:bg-white/[0.03] transition-all cursor-pointer">
                      <div className={cn(
                        "mt-2 h-2 w-2 rounded-full shrink-0",
                        item.type === 'critical' ? "bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.6)]" : item.type === 'warning' ? "bg-amber-500" : "bg-sky-500"
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white mb-1 leading-tight">{item.msg}</p>
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{item.time}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground self-center opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>

                <button className="mt-10 w-full py-5 text-[10px] font-black text-white bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all uppercase tracking-[0.3em]">
                  Explore Logs
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
