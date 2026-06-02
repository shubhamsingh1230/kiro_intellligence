"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { 
  Search, 
  Printer, 
  BrainCircuit, 
  History, 
  Activity, 
  Settings, 
  LogOut,
  Command as CommandIcon
} from "lucide-react"
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = (command: () => void) => {
    setOpen(false)
    command()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl p-0 border-white/10 bg-black/80 backdrop-blur-2xl overflow-hidden rounded-2xl shadow-2xl">
        <div className="flex items-center border-b border-white/5 px-4 h-14">
          <Search className="mr-3 h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            className="flex h-full w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground text-white"
            placeholder="Search fleet, analysis, or commands..."
          />
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            <span className="text-xs">ESC</span>
          </kbd>
        </div>
        <div className="max-h-[300px] overflow-y-auto p-2 subtle-scroll">
          <div className="px-2 py-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Navigation</div>
          {[
            { name: 'Dashboard', icon: Activity, path: '/dashboard' },
            { name: 'Predictor Matrix', icon: BrainCircuit, path: '/predict' },
            { name: 'History Logs', icon: History, path: '/history' },
            { name: 'System Monitoring', icon: Printer, path: '/admin' },
          ].map((item) => (
            <button
              key={item.path}
              onClick={() => runCommand(() => router.push(item.path))}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-all group"
            >
              <item.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              {item.name}
            </button>
          ))}
          
          <div className="mt-4 px-2 py-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Account</div>
          {[
            { name: 'Settings', icon: Settings, path: '/settings' },
            { name: 'Sign Out', icon: LogOut, path: '/' },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => runCommand(() => router.push(item.path))}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-all group"
            >
              <item.icon className="h-4 w-4 text-muted-foreground group-hover:text-rose-400 transition-colors" />
              {item.name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 border-t border-white/5 bg-white/[0.02] px-4 py-2 text-[10px] text-muted-foreground font-medium">
          <CommandIcon className="h-3 w-3" />
          <span>KIRO Global Command v1.0</span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
