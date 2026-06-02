"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  LayoutDashboard, 
  BrainCircuit, 
  History, 
  Settings, 
  Activity,
  Box,
  LogOut,
  Plus,
  Search,
  ChevronRight,
  Menu,
  X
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const SidebarContent = () => (
    <>
      <div className="flex h-24 items-center px-10 mb-6">
        <Link href="/" className="flex items-center gap-4">
          <div className="h-10 w-10 items-center justify-center rounded-2xl bg-white flex shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            <Box className="h-5 w-5 text-black" />
          </div>
          <span className="font-headline text-2xl font-black tracking-tighter text-white">KIRO</span>
        </Link>
      </div>

      <div className="px-6 mb-6">
        <button 
          onClick={() => {
            const e = new KeyboardEvent("keydown", {
              key: "k",
              metaKey: true,
              bubbles: true
            })
            document.dispatchEvent(e)
          }}
          className="flex w-full items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] px-5 py-3.5 text-[11px] font-black text-muted-foreground hover:bg-white/[0.06] transition-all group"
        >
          <Search className="h-4 w-4" />
          Quick Action
          <div className="ml-auto flex gap-1">
            <span className="text-[10px] font-mono bg-white/5 px-1.5 py-0.5 rounded-md border border-white/10">⌘</span>
            <span className="text-[10px] font-mono bg-white/5 px-1.5 py-0.5 rounded-md border border-white/10">K</span>
          </div>
        </button>
      </div>

      <div className="px-6 mb-10">
        <Link href="/predict">
          <button className="flex w-full items-center gap-3 rounded-2xl bg-primary px-5 py-4 text-[12px] font-black text-white hover:scale-[1.02] active:scale-[0.98] transition-all group shadow-xl shadow-primary/20 violet-glow">
            <Plus className="h-4 w-4 text-white" />
            New Analysis
          </button>
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-4 space-y-1.5">
        <p className="px-6 text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-4">Core Platform</p>
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "group relative flex items-center gap-4 rounded-2xl px-6 py-4 text-[13px] font-black transition-all duration-300 tracking-wide",
                isActive 
                  ? "text-white bg-white/[0.04] border border-white/[0.08]" 
                  : "text-muted-foreground hover:text-white hover:bg-white/[0.02]"
              )}
            >
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute left-0 w-1.5 h-6 bg-primary rounded-full shadow-[0_0_15px_rgba(139,92,246,0.6)]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <item.icon className={cn(
                "h-5 w-5 shrink-0 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
              )} />
              {item.name}
              {isActive && <ChevronRight className="ml-auto h-3 w-3 text-primary" />}
            </Link>
          )
        })}
      </div>

      <div className="mt-auto p-6 space-y-4">
        <div className="glass-card rounded-[1.5rem] p-5 mb-6 relative overflow-hidden bg-white/[0.02]">
          <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.25em] mb-4">System Core</p>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] font-black text-white tracking-tight">V2.4 Enterprise</span>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Live</span>
            </div>
          </div>
          <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "94%" }}
              className="h-full bg-primary" 
            />
          </div>
        </div>
        
        <div className="flex flex-col gap-1">
          <Link href="/settings" onClick={() => setMobileMenuOpen(false)}>
            <button className={cn(
              "flex w-full items-center gap-4 rounded-xl px-6 py-3.5 text-[12px] font-black transition-all",
              pathname === '/settings' ? "text-white bg-white/[0.04]" : "text-muted-foreground hover:text-white"
            )}>
              <Settings className="h-4.5 w-4.5" />
              Settings
            </button>
          </Link>
          <Link href="/auth">
            <button className="flex w-full items-center gap-4 rounded-xl px-6 py-3.5 text-[12px] font-black text-muted-foreground hover:text-rose-400 transition-all">
              <LogOut className="h-4.5 w-4.5" />
              Sign Out
            </button>
          </Link>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex h-full w-[280px] flex-col border-r border-white/[0.06] bg-[#020203] relative z-20">
        <SidebarContent />
      </div>

      {/* Mobile Nav Trigger */}
      <div className="lg:hidden fixed top-6 left-6 z-[60]">
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-xl"
        >
          {mobileMenuOpen ? <X className="text-white" /> : <Menu className="text-white" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-[#020203] flex flex-col lg:hidden"
          >
            <SidebarContent />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
