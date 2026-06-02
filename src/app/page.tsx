"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Box, BrainCircuit, ShieldCheck, Zap, Layers, Cpu, Activity, Sparkles } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center relative overflow-hidden">
      {/* Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-5%] w-[70%] h-[70%] bg-primary/20 rounded-full blur-[180px] pointer-events-none animate-slow-pan opacity-50" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[180px] pointer-events-none opacity-30" />
      
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <nav className="fixed top-0 w-full z-50 px-6 py-6">
        <div className="max-w-6xl mx-auto glass-card rounded-2xl px-6 h-16 flex items-center justify-between border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-gradient-to-br from-primary to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Box className="h-5 w-5 text-white" />
            </div>
            <span className="font-headline text-xl font-black tracking-tight text-white">KIRO</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            {['Engine', 'Fleet', 'Security', 'Company'].map(link => (
              <Link key={link} href="#" className="text-[11px] font-bold text-muted-foreground hover:text-white transition-all uppercase tracking-widest">{link}</Link>
            ))}
          </div>
          <Link href="/dashboard">
            <button className="px-6 py-2 rounded-xl bg-white text-black text-[11px] font-black hover:bg-white/90 transition-all hover:scale-105 active:scale-95 uppercase tracking-tighter">
              Get Started
            </button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 px-6 pt-48 pb-32 text-center max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-12"
        >
          <Sparkles className="h-3 w-3" />
          The New Standard in Additive Intel
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-headline text-6xl md:text-[9rem] font-black text-white tracking-tight mb-12 leading-[0.85] text-gradient"
        >
          Intelligence for <br />
          the Physical World.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-muted-foreground mb-20 leading-relaxed max-w-3xl mx-auto font-medium"
        >
          Predict 3D printing failures with enterprise-grade XGBoost engines. Transform your production floor into a self-correcting neural network.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/dashboard">
            <button className="group px-12 py-6 bg-white text-black rounded-2xl font-black hover:scale-105 active:scale-95 transition-all flex items-center gap-3 text-sm uppercase tracking-tight shadow-[0_0_40px_rgba(255,255,255,0.2)]">
              Launch Console
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <button className="px-12 py-6 glass-card text-white rounded-2xl font-black hover:bg-white/5 transition-all text-sm uppercase tracking-tight">
            View Docs
          </button>
        </motion.div>

        {/* Bento Grid Features */}
        <div className="mt-72 grid grid-cols-1 md:grid-cols-12 gap-6 text-left">
          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-8 glass-card p-12 rounded-[2.5rem] flex flex-col justify-between group premium-border"
          >
            <div>
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-12 group-hover:scale-110 transition-transform">
                <BrainCircuit className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-4xl font-black text-white mb-6 tracking-tight">Predictive XGBoost Core</h3>
              <p className="text-muted-foreground text-xl leading-relaxed max-w-md font-medium">
                Identify sub-millimeter anomalies with 99.4% precision using real-time machine telemetry.
              </p>
            </div>
            <div className="absolute right-[-5%] bottom-[-5%] w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="md:col-span-4 glass-card p-12 rounded-[2.5rem] flex flex-col justify-between group premium-border"
          >
            <div>
              <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-12 group-hover:scale-110 transition-transform">
                <Layers className="h-8 w-8 text-indigo-400" />
              </div>
              <h3 className="text-4xl font-black text-white mb-6 tracking-tight">Yield Recovery</h3>
              <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                Automated waste mitigation reduces scrap rates by up to 65%.
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      
      <footer className="mt-32 py-20 px-6 w-full border-t border-white/5 bg-[#020203]/80 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex items-center gap-3">
            <Box className="h-7 w-7 text-primary" />
            <span className="font-black text-white tracking-tighter uppercase text-2xl">KIRO SYSTEMS</span>
          </div>
          <p className="text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em]">
            © 2024 PRECISION ENGINEERING. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-12">
            {['Status', 'Privacy', 'Legal'].map(item => (
              <Link key={item} href="#" className="text-[10px] font-black text-muted-foreground hover:text-white uppercase tracking-widest">{item}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
