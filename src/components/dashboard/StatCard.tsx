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
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "glass-card rounded-[2.5rem] p-10 relative overflow-hidden group premium-border",
        className
      )}
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="flex flex-col gap-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-500">
              <Icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">{title}</p>
          </div>
          {trend && (
            <span className={cn(
              "text-[10px] font-black px-3 py-1.5 rounded-xl border",
              trend.positive 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                : "bg-rose-500/10 text-rose-400 border-rose-500/20"
            )}>
              {trend.value}
            </span>
          )}
        </div>

        <div>
          <h3 className="font-headline text-5xl font-black text-white tracking-tighter mb-2">{value}</h3>
          {description && (
            <p className="text-xs text-muted-foreground font-semibold leading-relaxed tracking-tight max-w-[200px]">
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}