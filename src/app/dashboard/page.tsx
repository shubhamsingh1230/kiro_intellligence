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
  Activity,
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
      <main className="flex-1 overflow-y-auto subtle-scroll relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] pointer-events-none -z-10" />
        
        <div className="max-w-[1400px] mx-auto p-10 space-y-12">
          <header className="flex items-end justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest">
                <Activity className="h-3 w-3" />
                Fleet Control v2.4
              </div>
              <h1 className="font-headline text-4xl font-bold text-white tracking-tight">Overview</h1>
            </div>
            
            <div className="flex items-center gap-4 glass-card px-4 py-2 rounded-xl">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full border border-background overflow-hidden">
                    <img src={`https://picsum.photos/seed/${i + 20}/32/32`} alt="avatar" />
                  </div>
                ))}
              </div>
              <div className="text-left border-l border-white/10 pl-4">
                <p className="text-[11px] font-bold text-white leading-none">Fleet Active</p>
                <p className="text-[9px] text-muted-foreground uppercase tracking-wider mt-1">12 systems online</p>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              index={0}
              title="Fleet Health" 
              value="99.8%" 
              description="Real-time stability aggregate"
              icon={Zap}
              trend={{ value: "+0.2%", positive: true }}
            />
            <StatCard 
              index={1}
              title="Active Nodes" 
              value="14/14" 
              description="Telemetry broadcasting stable"
              icon={Printer}
            />
            <StatCard 
              index={2}
              title="Yield Recovery" 
              value="12.4kg" 
              description="Prevented material waste"
              icon={Layers}
              trend={{ value: "+8%", positive: true }}
            />
            <StatCard 
              index={3}
              title="System Alerts" 
              value="0" 
              description="No integrity breaches detected"
              icon={AlertTriangle}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-8 glass-card rounded-[2rem] p-10 flex flex-col premium-border"
            >
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Predictive Failure Risk</h3>
                  <p className="text-[13px] text-muted-foreground mt-1">Cross-fleet aggregate predictive telemetry</p>
                </div>
                <div className="flex gap-2">
                  {['24H', '7D', '30D'].map((p) => (
                    <button key={p} className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-muted-foreground border border-white/5 hover:bg-white/5 transition-all">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="h-[380px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff03" />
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
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0A0A0B', 
                        border: '1px solid rgba(255,255,255,0.1)', 
                        borderRadius: '12px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="risk" 
                      stroke="#8B5CF6" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorRisk)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <div className="lg:col-span-4 space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="glass-card rounded-[2rem] p-8 flex flex-col premium-border h-full"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-white tracking-tight">Active Intelligence</h3>
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                
                <div className="space-y-4 flex-1">
                  {[
                    { type: 'critical', msg: 'Layer shift vector: Node-04', time: '1m ago' },
                    { type: 'warning', msg: 'Recalibration suggested', time: '45m ago' },
                    { type: 'info', msg: 'Fleet sync complete', time: '3h ago' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all cursor-pointer group">
                      <div className={cn(
                        "mt-1.5 h-1.5 w-1.5 rounded-full shrink-0",
                        item.type === 'critical' ? "bg-rose-500" : item.type === 'warning' ? "bg-amber-500" : "bg-sky-500"
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-bold text-white mb-1 leading-tight">{item.msg}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{item.time}</p>
                      </div>
                      <ArrowUpRight className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>

                <button className="mt-8 w-full py-4 text-[11px] font-bold text-white bg-white/[0.05] rounded-xl border border-white/[0.05] hover:bg-white/[0.1] transition-all uppercase tracking-widest">
                  View System Logs
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
