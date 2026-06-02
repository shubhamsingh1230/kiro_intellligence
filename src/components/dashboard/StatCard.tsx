
"use client"

import { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: string
    positive: boolean
  }
  className?: string
  index?: number
}

export function StatCard({ title, value, description, icon: Icon, trend, className, index = 0 }: StatCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={cn(
        "glass-card rounded-3xl p-6 relative overflow-hidden group hover:border-white/10 transition-all cursor-default",
        className
      )}
    >
      <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity -rotate-12 translate-x-4">
        <Icon className="h-24 w-24" />
      </div>
      
      <div className="flex flex-col gap-2 relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
            <Icon className="h-4 w-4 text-primary" />
          </div>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{title}</p>
        </div>

        <div className="flex items-baseline gap-3">
          <h3 className="font-headline text-3xl font-black text-white tracking-tighter">{value}</h3>
          {trend && (
            <span className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded-full border",
              trend.positive 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                : "bg-rose-500/10 text-rose-400 border-rose-500/20"
            )}>
              {trend.value}
            </span>
          )}
        </div>
        
        {description && (
          <p className="text-[11px] text-muted-foreground font-medium leading-tight max-w-[180px]">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  )
}
