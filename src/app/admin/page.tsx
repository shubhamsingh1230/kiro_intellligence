"use client"

import { Sidebar } from "@/components/dashboard/Sidebar"
import { StatCard } from "@/components/dashboard/StatCard"
import { 
  Activity, 
  Database, 
  ShieldCheck, 
  TrendingUp,
  RefreshCw,
  Gauge
} from "lucide-react"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts"

const perfData = [
  { time: '10:00', latency: 45, accuracy: 98.2 },
  { time: '11:00', latency: 48, accuracy: 98.4 },
  { time: '12:00', latency: 120, accuracy: 97.9 },
  { time: '13:00', latency: 42, accuracy: 98.5 },
  { time: '14:00', latency: 55, accuracy: 98.6 },
  { time: '15:00', latency: 49, accuracy: 98.8 },
]

export default function AdminPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <header className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="font-headline text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                <ShieldCheck className="h-10 w-10 text-emerald-500" />
                Model Monitoring
              </h1>
              <p className="text-muted-foreground">Internal oversight for XGBoost and Random Forest inference engines.</p>
            </div>
            <button className="px-4 py-2 bg-white/5 border border-white/10 text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-white/10 transition-all">
              <RefreshCw className="h-4 w-4" />
              Retrain Model
            </button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              title="Active Model" 
              value="v2.4.1-dist" 
              description="XGBoost Ensemble"
              icon={Database}
            />
            <StatCard 
              title="Avg Latency" 
              value="48ms" 
              description="End-to-end inference time"
              icon={Gauge}
              trend={{ value: "-4ms", positive: true }}
            />
            <StatCard 
              title="Drift Index" 
              value="0.002" 
              description="Data distribution shift"
              icon={TrendingUp}
              trend={{ value: "Stable", positive: true }}
            />
          </div>

          <div className="glass-card rounded-xl p-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h3 className="text-xl font-bold text-white">Inference Performance</h3>
                <p className="text-sm text-muted-foreground">Tracking accuracy vs. latency in production</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-primary" />
                  <span className="text-xs text-white">Accuracy (%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="text-xs text-white">Latency (ms)</span>
                </div>
              </div>
            </div>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={perfData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                  <XAxis 
                    dataKey="time" 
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
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F1117', border: '1px solid #374151', borderRadius: '8px' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="accuracy" 
                    stroke="#8B5CF6" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#8B5CF6', strokeWidth: 0 }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="latency" 
                    stroke="#10b981" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#10b981', strokeWidth: 0 }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5 text-emerald-500" />
              <p className="text-sm text-emerald-200">System health is optimal. No significant model drift detected in the last 24 hours.</p>
            </div>
            <span className="text-xs font-bold text-emerald-500 uppercase">Operational</span>
          </div>
        </div>
      </main>
    </div>
  )
}
