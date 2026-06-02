"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  BrainCircuit, 
  History, 
  Settings, 
  ShieldAlert, 
  Activity,
  Box
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Failure Predictor', href: '/predict', icon: BrainCircuit },
  { name: 'Print History', href: '/history', icon: History },
  { name: 'Model Monitoring', href: '/admin', icon: Activity },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col border-r border-white/5 bg-background/50 backdrop-blur-xl">
      <div className="flex h-16 shrink-0 items-center px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary violet-glow">
            <Box className="h-5 w-5 text-white" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight text-white">KIRO</span>
        </Link>
      </div>
      <nav className="flex flex-1 flex-col px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-150",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "h-4 w-4 shrink-0 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
              )} />
              {item.name}
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto border-t border-white/5 p-4">
        <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-white transition-all">
          <Settings className="h-4 w-4" />
          Settings
        </button>
      </div>
    </div>
  )
}
