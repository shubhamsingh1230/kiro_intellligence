"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { 
  LayoutDashboard, 
  BrainCircuit, 
  History, 
  Settings, 
  Activity,
  Box,
  LogOut,
  Plus
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Predictor', href: '/predict', icon: BrainCircuit },
  { name: 'History', href: '/history', icon: History },
  { name: 'Monitoring', href: '/admin', icon: Activity },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-[280px] flex-col border-r border-white/5 bg-[#020203]/40 backdrop-blur-3xl relative z-20">
      <div className="flex h-24 items-center px-10">
        <Link href="/" className="flex items-center gap-4 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-indigo-600 shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform">
            <Box className="h-5 w-5 text-white" />
          </div>
          <span className="font-headline text-2xl font-black tracking-tight text-white uppercase">KIRO</span>
        </Link>
      </div>

      <div className="px-6 mb-10">
        <Link href="/predict">
          <button className="flex w-full items-center justify-between gap-4 rounded-2xl bg-white/[0.03] border border-white/10 px-6 py-4 text-xs font-black text-white hover:bg-white/10 transition-all group violet-glow">
            <span className="flex items-center gap-3">
              <Plus className="h-4 w-4 text-primary" />
              NEW ANALYSIS
            </span>
            <span className="text-[10px] text-muted-foreground bg-white/5 px-2 py-1 rounded-lg border border-white/10 font-mono">⌘N</span>
          </button>
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-6 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-4 rounded-2xl px-6 py-4 text-[13px] font-bold transition-all duration-500",
                isActive 
                  ? "text-white bg-white/[0.06] border border-white/[0.05]" 
                  : "text-muted-foreground hover:text-white"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute left-0 w-1.5 h-6 bg-primary rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <item.icon className={cn(
                "h-5 w-5 shrink-0 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
              )} />
              {item.name}
            </Link>
          )
        })}
      </div>

      <div className="mt-auto p-6 space-y-4">
        <div className="glass-card rounded-[1.5rem] p-6 mb-6 relative overflow-hidden group">
          <div className="absolute top-[-20%] right-[-20%] p-6 opacity-5 group-hover:opacity-10 transition-opacity">
            <BrainCircuit className="h-20 w-20" />
          </div>
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">AI AGENT STATUS</p>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-black text-white uppercase">v2.44 PRO</span>
            <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              ONLINE
            </span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "88%" }}
              className="h-full bg-gradient-to-r from-primary to-indigo-600" 
            />
          </div>
        </div>
        
        <button className="flex w-full items-center gap-4 rounded-2xl px-6 py-4 text-xs font-bold text-muted-foreground hover:bg-white/5 hover:text-white transition-all">
          <Settings className="h-5 w-5" />
          Settings
        </button>
        <button className="flex w-full items-center gap-4 rounded-2xl px-6 py-4 text-xs font-bold text-muted-foreground hover:bg-rose-500/10 hover:text-rose-400 transition-all">
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  )
}
