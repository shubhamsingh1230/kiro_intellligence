
"use client"

import { Sidebar } from "@/components/dashboard/Sidebar"
import { StatCard } from "@/components/dashboard/StatCard"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { 
  AlertTriangle, 
  Printer, 
  Layers, 
  Cpu,
  ChevronRight,
  Sparkles,
  ArrowUpRight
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
    <div className="flex h-screen overflow-hidden bg-[#020203]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 md:p-10 relative">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto space-y-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-[0.2em]"
              >
                <Sparkles className="h-3 w-3" />
                Live Fleet Intelligence
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-headline text-4xl font-black text-white tracking-tight"
              >
                Fleet Console
              </motion.h1>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-[#020203] bg-white/10 backdrop-blur-md" />
                ))}
              </div>
              <p className="text-xs text-muted-foreground font-medium">3 active operators</p>
            </div>
          </header>

          {/* Stat Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              index={0}
              title="Predictive Health" 
              value="94.2%" 
              description="Fleet-wide aggregate model confidence"
              icon={Cpu}
              trend={{ value: "+2.4%", positive: true }}
            />
            <StatCard 
              index={1}
              title="Active Fleet" 
              value="12/14" 
              description="Units currently streaming telemetry"
              icon={Printer}
            />
            <StatCard 
              index={2}
              title="Yield Loss" 
              value="4.8kg" 
              description="Estimated filament waste prevented"
              icon={Layers}
              trend={{ value: "+12%", positive: true }}
            />
            <StatCard 
              index={3}
              title="Risk Events" 
              value="3" 
              description="High probability failure signals detected"
              icon={AlertTriangle}
              className={cn("border-rose-500/20 shadow-lg shadow-rose-500/5")}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart Area */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 glass-card rounded-[2.5rem] p-8"
            >
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Anomalous Risk Distribution</h3>
                  <p className="text-xs text-muted-foreground font-medium mt-1">Real-time aggregate of predictive failure vectors</p>
                </div>
                <button className="h-10 w-10 glass-card rounded-xl flex items-center justify-center hover:bg-white/5 transition-colors border-white/10">
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
              <div className="h-[340px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff08" />
                    <XAxis 
                      dataKey="name" 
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
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(2, 2, 3, 0.9)', 
                        border: '1px solid rgba(255,255,255,0.1)', 
                        borderRadius: '16px',
                        backdropFilter: 'blur(10px)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="risk" 
                      stroke="#8B5CF6" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorRisk)" 
                      animationDuration={1500}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Notifications Panel */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card rounded-[2.5rem] p-8 flex flex-col"
            >
              <h3 className="text-xl font-bold text-white tracking-tight mb-6">Critical Actions</h3>
              <div className="space-y-4 flex-1">
                {[
                  { id: 1, type: 'critical', msg: 'Layer shift predicted on Unit 04', time: '2m ago' },
                  { id: 2, type: 'warning', msg: 'Z-Axis recalibration required: 09', time: '1h ago' },
                  { id: 3, type: 'info', msg: 'Batch-12 completed successfully', time: '3h ago' }
                ].map((item, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    key={item.id} 
                    className="group flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] transition-all cursor-pointer"
                  >
                    <div className={cn(
                      "mt-1.5 h-1.5 w-1.5 rounded-full",
                      item.type === 'critical' ? "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" : item.type === 'warning' ? "bg-amber-500" : "bg-sky-500"
                    )} />
                    <div className="flex-1">
                      <p className="text-xs font-bold text-white mb-1 group-hover:text-primary transition-colors">{item.msg}</p>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{item.time}</p>
                    </div>
                    <ChevronRight className="h-3 w-3 text-muted-foreground self-center opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
              </div>
              <button className="mt-8 w-full py-4 text-xs font-bold text-white bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all uppercase tracking-widest">
                Audit All Signals
              </button>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
