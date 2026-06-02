
"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Box, BrainCircuit, ShieldCheck, Zap, Layers, Cpu, TrendingUp } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#020203] flex flex-col items-center relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[160px] pointer-events-none opacity-50" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[160px] pointer-events-none opacity-30" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <nav className="fixed top-0 w-full z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto glass-panel rounded-full px-6 h-14 flex items-center justify-between border border-white/10 shadow-lg">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 bg-primary rounded-md flex items-center justify-center shadow-lg shadow-primary/20">
              <Box className="h-4 w-4 text-white" />
            </div>
            <span className="font-headline text-lg font-bold tracking-tight text-white">KIRO</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-white transition-colors">Features</Link>
            <Link href="#enterprise" className="text-sm text-muted-foreground hover:text-white transition-colors">Enterprise</Link>
            <Link href="#about" className="text-sm text-muted-foreground hover:text-white transition-colors">About</Link>
          </div>
          <Link href="/dashboard">
            <button className="px-5 py-2 rounded-full bg-white text-black text-xs font-bold hover:bg-white/90 transition-all active:scale-95">
              Get Started
            </button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 px-6 pt-32 pb-24 text-center max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-8"
        >
          <Zap className="h-3 w-3" />
          The future of additive manufacturing
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-headline text-5xl md:text-8xl font-black text-white tracking-tight mb-8 leading-[1.1] text-gradient"
        >
          Intelligence for the <br className="hidden md:block"/> 
          Physical World.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed max-w-2xl mx-auto font-medium"
        >
          KIRO leverages proprietary XGBoost engines to predict failures before they happen, saving thousands in material costs and machine time.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard">
            <button className="group px-8 py-4 bg-primary text-white rounded-2xl font-bold violet-glow hover:scale-105 active:scale-95 transition-all flex items-center gap-2 text-sm">
              Launch Analytics
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <button className="px-8 py-4 glass-card text-white rounded-2xl font-bold hover:bg-white/5 transition-all text-sm border-white/10">
            Book an Audit
          </button>
        </motion.div>

        {/* Feature Bento Grid */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-12 gap-6 text-left">
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-8 glass-card p-10 rounded-[2rem] flex flex-col justify-between overflow-hidden relative"
          >
            <div className="relative z-10">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <BrainCircuit className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">Predictive XGBoost Core</h3>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Our model processes 200+ telemetry points per second to identify sub-millimeter anomalies and thermal drift with 98.4% accuracy.
              </p>
            </div>
            <div className="absolute right-0 bottom-0 w-1/2 h-1/2 bg-primary/5 blur-3xl rounded-full" />
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-4 glass-card p-10 rounded-[2rem] flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6">
                <Layers className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">Material Savings</h3>
              <p className="text-muted-foreground leading-relaxed">
                Automated waste mitigation reduces PLA and ABS scrap by up to 45%.
              </p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-4 glass-card p-10 rounded-[2rem] flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-6">
                <Cpu className="h-6 w-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">Fleet Agnostic</h3>
              <p className="text-muted-foreground leading-relaxed">
                Compatible with Bambu Lab, Prusa, Voron, and custom Klipper-based systems.
              </p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-8 glass-card p-10 rounded-[2rem] flex flex-col justify-between relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center mb-6">
                <TrendingUp className="h-6 w-6 text-orange-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">Real-time Telemetry</h3>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Stream data from your entire production floor into a single, encrypted source of truth for your engineering team.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      
      <footer className="mt-auto py-12 px-6 w-full border-t border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Box className="h-5 w-5 text-primary" />
            <span className="font-bold text-white">KIRO SYSTEMS</span>
          </div>
          <p className="text-muted-foreground text-xs uppercase tracking-widest">
            © 2024 PRECISION ENGINEERING FOR MODERN MANUFACTURING.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs text-muted-foreground hover:text-white">Security</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-white">Privacy</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-white">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
