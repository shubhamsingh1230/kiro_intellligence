"use client"

import { Sidebar } from "@/components/dashboard/Sidebar"
import { StatCard } from "@/components/dashboard/StatCard"
import { cn } from "@/lib/utils"
import { 
  Zap, 
  AlertTriangle, 
  BarChart3, 
  Printer, 
  Layers, 
  Cpu 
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
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <header className="flex flex-col gap-2">
            <h1 className="font-headline text-4xl font-bold text-white tracking-tight">System Overview</h1>
            <p className="text-muted-foreground">Real-time predictive analytics and fleet health monitoring.</p>
          </header>

          {/* Stat Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Predictive Health" 
              value="94.2%" 
              description="Average model confidence score"
              icon={Cpu}
              trend={{ value: "+2.4%", positive: true }}
            />
            <StatCard 
              title="Active Fleet" 
              value="12/14" 
              description="Printers currently in production"
              icon={Printer}
            />
            <StatCard 
              title="Waste Mitigated" 
              value="4.8kg" 
              description="Filament saved by AI predictions"
              icon={Layers}
              trend={{ value: "+12%", positive: true }}
            />
            <StatCard 
              title="Risk Alerts" 
              value="3" 
              description="High probability failure detections"
              icon={AlertTriangle}
              className="border-rose-500/20"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Risk Trends Chart */}
            <div className="lg:col-span-2 glass-card rounded-xl p-6">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-semibold text-white">Risk Probability Trends</h3>
                  <p className="text-sm text-muted-foreground">Fleet-wide failure likelihood over the last 7 days</p>
                </div>
                <BarChart3 className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                    <XAxis 
                      dataKey="name" 
                      stroke="#4b5563" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#4b5563" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0F1117', border: '1px solid #374151', borderRadius: '8px' }}
                      itemStyle={{ color: '#8B5CF6' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="risk" 
                      stroke="#8B5CF6" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorRisk)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Notifications / Actions */}
            <div className="glass-card rounded-xl p-6 flex flex-col">
              <h3 className="text-lg font-semibold text-white mb-4">Urgent Actions</h3>
              <div className="space-y-4 flex-1">
                {[
                  { id: 1, type: 'critical', msg: 'Layer shift predicted on Printer-04', time: '2m ago' },
                  { id: 2, type: 'warning', msg: 'Z-Axis maintenance due for Printer-09', time: '1h ago' },
                  { id: 3, type: 'info', msg: 'Calibration successful for Carbon-X1', time: '3h ago' }
                ].map((item) => (
                  <div key={item.id} className="flex gap-4 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className={cn(
                      "mt-1 h-2 w-2 rounded-full",
                      item.type === 'critical' ? "bg-rose-500" : item.type === 'warning' ? "bg-amber-500" : "bg-sky-500"
                    )} />
                    <div>
                      <p className="text-sm font-medium text-white">{item.msg}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-6 w-full py-2 text-sm font-medium text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-all">
                View All Events
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
