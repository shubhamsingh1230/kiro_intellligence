"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Box, BrainCircuit, ShieldCheck, Zap, Layers, Cpu, Activity, Sparkles } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#020203] flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-5%] w-[70%] h-[70%] bg-primary/10 rounded-full blur-[180px] pointer-events-none animate-slow-pan opacity-50" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[180px] pointer-events-none opacity-30" />
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <nav className="fixed top-0 w-full z-50 px-6 py-6">
        <div className="max-w-6xl mx-auto glass-card rounded-2xl px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center shadow-lg shadow-white/10">
              <Box className="h-4 w-4 text-black" />
            </div>
            <span className="font-headline text-lg font-bold tracking-tight text-white">KIRO</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            {['Engine', 'Fleet', 'Security'].map(link => (
              <Link key={link} href="#" className="text-[12px] font-medium text-muted-foreground hover:text-white transition-all tracking-wide">{link}</Link>
            ))}
          </div>
          <Link href="/dashboard">
            <button className="px-5 py-2 rounded-xl bg-white text-black text-[12px] font-bold hover:bg-white/90 transition-all hover:scale-105 active:scale-95">
              Launch Console
            </button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 px-6 pt-48 pb-32 text-center max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold tracking-wide mb-10"
        >
          <Sparkles className="h-3.5 w-3.5" />
          The New Standard in Physical Intelligence
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-headline text-5xl md:text-[7rem] font-bold text-white tracking-tighter mb-10 leading-[0.9] text-gradient"
        >
          Intelligence for <br />
          the Physical World.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground mb-16 leading-relaxed max-w-2xl mx-auto font-medium"
        >
          Predict failures with sub-millimeter precision. Transform your production floor into a self-correcting neural network with KIRO.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard">
            <button className="group px-8 py-4 bg-white text-black rounded-xl font-bold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 text-sm">
              Start Building
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <button className="px-8 py-4 glass-card text-white rounded-xl font-bold hover:bg-white/5 transition-all text-sm">
            Read Documentation
          </button>
        </motion.div>

        <div className="mt-64 grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-7 glass-card p-10 rounded-[2rem] flex flex-col justify-between group premium-border overflow-hidden"
          >
            <div>
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-8">
                <BrainCircuit className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Predictive XGBoost Core</h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-sm font-medium">
                Identify anomalies with 99.4% precision using real-time machine telemetry and historic fleet data.
              </p>
            </div>
            <div className="absolute right-[-10%] bottom-[-10%] w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-5 glass-card p-10 rounded-[2rem] flex flex-col justify-between group premium-border"
          >
            <div>
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-8">
                <Layers className="h-6 w-6 text-indigo-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Yield Recovery</h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                Automated waste mitigation reduces scrap rates by up to 65% across distributed networks.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      
      <footer className="mt-32 py-16 px-6 w-full border-t border-white/5 bg-[#020203]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-3">
            <Box className="h-6 w-6 text-white" />
            <span className="font-bold text-white tracking-tight uppercase text-xl">KIRO</span>
          </div>
          <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">
            © 2024 PRECISION SYSTEMS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            {['Status', 'Privacy', 'Terms'].map(item => (
              <Link key={item} href="#" className="text-[11px] font-medium text-muted-foreground hover:text-white uppercase tracking-wider">{item}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
