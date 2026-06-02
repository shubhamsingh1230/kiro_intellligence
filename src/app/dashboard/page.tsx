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
  ArrowUpRight,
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
}

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto subtle-scroll relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] pointer-events-none -z-10" />
        
        <div className="max-w-[1600px] mx-auto p-8 md:p-12 space-y-12">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-1">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-primary text-[10px] font-black uppercase tracking-[0.3em]"
              >
                <Activity className="h-3 w-3" />
                Fleet Intel v2.4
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
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-background bg-white/5 backdrop-blur-md overflow-hidden">
                    <img src={`https://picsum.photos/seed/${i + 20}/40/40`} alt="avatar" />
                  </div>
                ))}
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-white">Engineering Team</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">3 active nodes</p>
              </div>
            </div>
          </header>

          {/* Stats Bento */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <StatCard 
              index={0}
              title="Fleet Stability" 
              value="99.2%" 
              description="Aggregate real-time performance score"
              icon={Zap}
              trend={{ value: "+0.8%", positive: true }}
            />
            <StatCard 
              index={1}
              title="Active Units" 
              value="12/14" 
              description="Hardware streaming active telemetry"
              icon={Printer}
            />
            <StatCard 
              index={2}
              title="Yield Recovery" 
              value="8.4kg" 
              description="Material waste prevented this month"
              icon={Layers}
              trend={{ value: "+14%", positive: true }}
            />
            <StatCard 
              index={3}
              title="Security Alerts" 
              value="0" 
              description="Zero integrity breaches detected"
              icon={AlertTriangle}
              className="border-emerald-500/10 shadow-emerald-500/5"
            />
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Primary Analysis Chart */}
            <motion.div 
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="lg:col-span-8 glass-card rounded-[2rem] p-10 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h3 className="text-2xl font-black text-white tracking-tight">Anomalous Risk Distribution</h3>
                  <p className="text-sm text-muted-foreground font-medium mt-1">Cross-fleet aggregate of predictive failure vectors</p>
                </div>
                <div className="flex gap-2">
                  {['24h', '7d', '30d'].map((p) => (
                    <button key={p} className="px-3 py-1.5 rounded-lg text-[10px] font-bold text-muted-foreground border border-white/5 hover:border-white/10 hover:text-white transition-all uppercase">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="h-[400px] w-full mt-auto">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25}/>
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
                      dy={15}
                    />
                    <YAxis 
                      stroke="#4b5563" 
                      fontSize={11} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }}
                      contentStyle={{ 
                        backgroundColor: 'rgba(2, 2, 3, 0.95)', 
                        border: '1px solid rgba(255,255,255,0.1)', 
                        borderRadius: '16px',
                        backdropFilter: 'blur(10px)',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.8)'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="risk" 
                      stroke="#8B5CF6" 
                      strokeWidth={4}
                      fillOpacity={1} 
                      fill="url(#colorRisk)" 
                      animationDuration={2000}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Sidebar Actions/Feeds */}
            <div className="lg:col-span-4 space-y-8 flex flex-col">
              <motion.div 
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.5 }}
                className="glass-card rounded-[2rem] p-8 flex-1"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-black text-white tracking-tight">Fleet Events</h3>
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                
                <div className="space-y-5">
                  {[
                    { type: 'critical', msg: 'Layer shift predicted on Node-04', time: '2m ago' },
                    { type: 'warning', msg: 'Z-Axis recalibration required', time: '1h ago' },
                    { type: 'info', msg: 'Fleet sync successful (v2.41)', time: '3h ago' }
                  ].map((item, idx) => (
                    <div key={idx} className="group relative flex gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] transition-all cursor-pointer">
                      <div className={cn(
                        "mt-2 h-1.5 w-1.5 rounded-full shrink-0",
                        item.type === 'critical' ? "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]" : item.type === 'warning' ? "bg-amber-500" : "bg-sky-500"
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white mb-1 leading-tight">{item.msg}</p>
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{item.time}</p>
                      </div>
                      <ChevronRight className="h-3 w-3 text-muted-foreground self-center opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>

                <button className="mt-8 w-full py-4 text-[10px] font-black text-white bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-all uppercase tracking-[0.3em]">
                  View System Logs
                </button>
              </motion.div>

              <motion.div 
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.6 }}
                className="glass-card rounded-[2rem] p-8 bg-primary/[0.03] border-primary/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-tight">Auto-Correction</h4>
                    <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Active Intelligence</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                  KIRO is currently monitoring 14 nodes. Automated corrective vectors are ready for deployment.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}