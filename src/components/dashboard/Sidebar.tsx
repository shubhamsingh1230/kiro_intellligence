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
  ChevronRight,
  LogOut,
  Command,
  Plus
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Predictor', href: '/predict', icon: BrainCircuit },
  { name: 'History', href: '/history', icon: History },
  { name: 'Analytics', href: '/admin', icon: Activity },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-[260px] flex-col border-r border-white/5 bg-[#020203]/50 backdrop-blur-xl relative z-20">
      {/* Brand Header */}
      <div className="flex h-20 items-center px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-indigo-600 shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
            <Box className="h-5 w-5 text-white" />
          </div>
          <span className="font-headline text-2xl font-black tracking-tight text-white">KIRO</span>
        </Link>
      </div>

      {/* Nav Actions */}
      <div className="px-4 mb-6">
        <Link href="/predict">
          <button className="flex w-full items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-all group">
            <span className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-primary" />
              New Analysis
            </span>
            <span className="text-[10px] text-muted-foreground bg-white/5 px-1.5 py-0.5 rounded border border-white/10">N</span>
          </button>
        </Link>
      </div>

      {/* Primary Navigation */}
      <div className="flex flex-1 flex-col px-4 py-2">
        <div className="space-y-1.5">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300",
                  isActive 
                    ? "text-white bg-white/[0.05] border border-white/[0.05]" 
                    : "text-muted-foreground hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-indicator"
                    className="absolute left-0 w-1 h-5 bg-primary rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <item.icon className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
                )} />
                {item.name}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Footer Section */}
      <div className="mt-auto p-4 space-y-2">
        <div className="glass-card rounded-2xl p-5 mb-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <BrainCircuit className="h-12 w-12" />
          </div>
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3">Model Status</p>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white">v2.41 Enterprise</span>
            <span className="text-[10px] text-emerald-500 font-bold uppercase">Online</span>
          </div>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "65%" }}
              className="h-full bg-primary" 
            />
          </div>
        </div>
        
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-white/5 hover:text-white transition-all">
          <Settings className="h-4 w-4" />
          Settings
        </button>
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-muted-foreground hover:bg-rose-500/10 hover:text-rose-400 transition-all">
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  )
}