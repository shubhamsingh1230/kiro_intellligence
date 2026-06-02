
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
  LogOut
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Predictor', href: '/predict', icon: BrainCircuit },
  { name: 'History', href: '/history', icon: History },
  { name: 'Monitoring', href: '/admin', icon: Activity },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-[240px] flex-col border-r border-white/5 bg-[#020203] relative z-20">
      <div className="flex h-20 items-center px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
            <Box className="h-5 w-5 text-white" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-white">KIRO</span>
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-3 py-6">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "text-white" 
                    : "text-muted-foreground hover:bg-white/[0.03] hover:text-white"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-white/[0.05] border border-white/5 rounded-xl -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <item.icon className={cn(
                  "h-4 w-4 shrink-0 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
                )} />
                {item.name}
                {isActive && <ChevronRight className="ml-auto h-3 w-3 text-primary" />}
              </Link>
            )
          })}
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-white/5">
        <div className="glass-card rounded-2xl p-4 mb-4">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Inference Load</p>
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-primary" />
          </div>
          <p className="text-[10px] text-primary mt-2">v2.41 Active</p>
        </div>
        
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-white transition-all">
          <Settings className="h-4 w-4" />
          Preferences
        </button>
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-rose-500/10 hover:text-rose-400 transition-all mt-1">
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  )
}
