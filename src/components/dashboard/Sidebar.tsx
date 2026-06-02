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
  Plus,
  Search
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
    <div className="flex h-full w-[260px] flex-col border-r border-white/[0.05] bg-[#020203] relative z-20">
      <div className="flex h-20 items-center px-8 mb-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-8 w-8 items-center justify-center rounded-lg bg-white flex shadow-lg shadow-white/5">
            <Box className="h-4 w-4 text-black" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tighter text-white">KIRO</span>
        </Link>
      </div>

      <div className="px-4 mb-4">
        <button 
          onClick={() => {
            const e = new KeyboardEvent("keydown", {
              key: "k",
              metaKey: true,
              bubbles: true
            })
            document.dispatchEvent(e)
          }}
          className="flex w-full items-center gap-3 rounded-xl bg-white/[0.03] border border-white/5 px-4 py-2.5 text-[11px] font-bold text-muted-foreground hover:bg-white/5 transition-all group"
        >
          <Search className="h-3.5 w-3.5" />
          Quick Search...
          <span className="ml-auto text-[9px] font-mono opacity-50">⌘K</span>
        </button>
      </div>

      <div className="px-4 mb-8">
        <Link href="/predict">
          <button className="flex w-full items-center gap-3 rounded-xl bg-white/[0.05] border border-white/[0.1] px-4 py-3 text-[12px] font-bold text-white hover:bg-white/[0.08] transition-all group">
            <Plus className="h-4 w-4 text-primary" />
            New Analysis
          </button>
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-3 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-4 py-3 text-[13px] font-medium transition-all duration-300",
                isActive 
                  ? "text-white bg-white/[0.03]" 
                  : "text-muted-foreground hover:text-white hover:bg-white/[0.01]"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute left-0 w-1 h-5 bg-primary rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <item.icon className={cn(
                "h-4.5 w-4.5 shrink-0 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
              )} />
              {item.name}
            </Link>
          )
        })}
      </div>

      <div className="mt-auto p-4 space-y-4">
        <div className="glass-card rounded-2xl p-4 mb-4 relative overflow-hidden bg-white/[0.01]">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-3">System Health</p>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-white">PRO v2.4</span>
            <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Stable
            </span>
          </div>
          <div className="h-1 w-full bg-white/[0.05] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "92%" }}
              className="h-full bg-primary" 
            />
          </div>
        </div>
        
        <Link href="/settings">
          <button className={cn(
            "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[12px] font-medium transition-all",
            pathname === '/settings' ? "text-white bg-white/[0.03]" : "text-muted-foreground hover:text-white"
          )}>
            <Settings className="h-4 w-4" />
            Settings
          </button>
        </Link>
        <Link href="/">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[12px] font-medium text-muted-foreground hover:text-rose-400 transition-all">
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </Link>
      </div>
    </div>
  )
}
