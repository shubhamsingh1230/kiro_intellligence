"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Box, BrainCircuit, ShieldCheck, Zap, Layers, Cpu, TrendingUp, Sparkles, Activity } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[160px] pointer-events-none animate-slow-pan" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <nav className="fixed top-0 w-full z-50 px-6 py-6">
        <div className="max-w-5xl mx-auto glass-card rounded-2xl px-6 h-16 flex items-center justify-between border-white/10 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 bg-gradient-to-br from-primary to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
              <Box className="h-4 w-4 text-white" />
            </div>
            <span className="font-headline text-xl font-black tracking-tight text-white uppercase">KIRO</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            {['Technology', 'Enterprise', 'Security', 'Company'].map(link => (
              <Link key={link} href="#" className="text-[11px] font-black text-muted-foreground hover:text-white transition-all uppercase tracking-widest">{link}</Link>
            ))}
          </div>
          <Link href="/dashboard">
            <button className="px-6 py-2 rounded-xl bg-white text-black text-xs font-black hover:bg-white/90 transition-all hover:scale-105 active:scale-95 uppercase tracking-tighter">
              Console
            </button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 px-6 pt-48 pb-32 text-center max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-12"
        >
          <Sparkles className="h-3 w-3" />
          The New Standard in Additive Intel
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-headline text-6xl md:text-9xl font-black text-white tracking-tight mb-10 leading-[0.9] text-gradient"
        >
          Intelligence for <br />
          the Physical World.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-muted-foreground mb-16 leading-relaxed max-w-3xl mx-auto font-medium"
        >
          KIRO leverages proprietary XGBoost engines to predict failures before they happen, transforming production floors into self-correcting neural networks.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/dashboard">
            <button className="group px-10 py-5 bg-white text-black rounded-2xl font-black hover:scale-105 active:scale-95 transition-all flex items-center gap-3 text-sm uppercase tracking-tight">
              Launch Analytics
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <button className="px-10 py-5 glass-card text-white rounded-2xl font-black hover:bg-white/5 transition-all text-sm uppercase tracking-tight border-white/10">
            Read Documentation
          </button>
        </motion.div>

        {/* Premium Bento Grid */}
        <div className="mt-64 bento-grid text-left">
          <motion.div 
            whileHover={{ y: -8 }}
            className="md:col-span-8 glass-card p-12 rounded-[2.5rem] flex flex-col justify-between overflow-hidden relative group"
          >
            <div className="relative z-10">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                <BrainCircuit className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Predictive XGBoost Core</h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md font-medium">
                Our model processes 200+ telemetry points per second to identify sub-millimeter anomalies with 99.4% precision.
              </p>
            </div>
            <div className="absolute right-[-10%] bottom-[-10%] w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
          </motion.div>

          <motion.div 
            whileHover={{ y: -8 }}
            className="md:col-span-4 glass-card p-12 rounded-[2.5rem] flex flex-col justify-between group"
          >
            <div>
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                <Layers className="h-7 w-7 text-indigo-400" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Yield Max</h3>
              <p className="text-muted-foreground leading-relaxed font-medium">
                Automated waste mitigation reduces scrap rates by up to 65% in enterprise environments.
              </p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -8 }}
            className="md:col-span-4 glass-card p-12 rounded-[2.5rem] flex flex-col justify-between group"
          >
            <div>
              <div className="h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                <Cpu className="h-7 w-7 text-emerald-400" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Edge Agnostic</h3>
              <p className="text-muted-foreground leading-relaxed font-medium">
                Full integration for Bambu Lab, Prusa, and industrial Klipper systems via encrypted API.
              </p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -8 }}
            className="md:col-span-8 glass-card p-12 rounded-[2.5rem] flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="h-12 w-12 rounded-xl bg-rose-500/10 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                <Activity className="h-7 w-7 text-rose-400" />
              </div>
              <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Neural Telemetry</h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md font-medium">
                Stream encrypted floor data into a single, high-fidelity command console for your engineering team.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      
      <footer className="mt-auto py-16 px-6 w-full border-t border-white/5 bg-[#020203]/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-3">
            <Box className="h-6 w-6 text-primary" />
            <span className="font-black text-white tracking-tighter uppercase text-xl">KIRO SYSTEMS</span>
          </div>
          <p className="text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em]">
            © 2024 PRECISION ENGINEERING FOR MODERN MANUFACTURING.
          </p>
          <div className="flex gap-10">
            {['Security', 'Privacy', 'Network'].map(item => (
              <Link key={item} href="#" className="text-[10px] font-black text-muted-foreground hover:text-white uppercase tracking-widest">{item}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}