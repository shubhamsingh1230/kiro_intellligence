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
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "glass-card rounded-2xl p-8 relative overflow-hidden group premium-border",
        className
      )}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex flex-col gap-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center group-hover:bg-primary/5 transition-all">
              <Icon className="h-4.5 w-4.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{title}</p>
          </div>
          {trend && (
            <span className={cn(
              "text-[10px] font-bold px-2 py-1 rounded-lg border",
              trend.positive 
                ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/10" 
                : "bg-rose-500/5 text-rose-500 border-rose-500/10"
            )}>
              {trend.value}
            </span>
          )}
        </div>

        <div>
          <h3 className="font-headline text-4xl font-bold text-white tracking-tight mb-1">{value}</h3>
          {description && (
            <p className="text-[11px] text-muted-foreground font-medium leading-tight">
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
