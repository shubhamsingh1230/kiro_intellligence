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
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "glass-card rounded-[2rem] p-8 relative overflow-hidden group premium-border",
        className
      )}
    >
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex flex-col gap-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
              <Icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{title}</p>
          </div>
          {trend && (
            <span className={cn(
              "text-[10px] font-black px-2.5 py-1 rounded-lg border",
              trend.positive 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                : "bg-rose-500/10 text-rose-400 border-rose-500/20"
            )}>
              {trend.value}
            </span>
          )}
        </div>

        <div>
          <h3 className="font-headline text-4xl font-black text-white tracking-tighter mb-1">{value}</h3>
          {description && (
            <p className="text-[11px] text-muted-foreground font-semibold leading-relaxed tracking-tight">
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}