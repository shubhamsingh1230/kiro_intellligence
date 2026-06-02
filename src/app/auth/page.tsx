"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Box, ArrowRight, Github, Mail } from "lucide-react"
import Link from "next/link"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="min-h-screen bg-[#020203] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[180px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[440px] z-10"
      >
        <div className="flex flex-col items-center mb-10">
          <Link href="/" className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-2xl">
              <Box className="h-5 w-5 text-black" />
            </div>
            <span className="font-headline text-2xl font-black tracking-tighter text-white">KIRO</span>
          </Link>
          <h1 className="text-3xl font-black text-white tracking-tight text-center">
            {isLogin ? "Welcome back." : "Initialize account."}
          </h1>
          <p className="text-muted-foreground text-sm mt-3 font-medium">
            {isLogin ? "Access your fleet control center." : "Join the precision engineering network."}
          </p>
        </div>

        <div className="glass-card rounded-[2.5rem] p-10 premium-border space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email"
                placeholder="engineer@precision.systems"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium placeholder:text-muted-foreground/30"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1">Password</label>
              <input 
                type="password"
                placeholder="••••••••"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium placeholder:text-muted-foreground/30"
              />
            </div>
          </div>

          <Link href="/dashboard" className="block">
            <button className="w-full py-4 bg-white text-black rounded-2xl font-black text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
              {isLogin ? "Sign In" : "Create Account"}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-black text-muted-foreground tracking-widest">
              <span className="bg-[#020203] px-4">Enterprise SSO</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3.5 bg-white/[0.03] border border-white/10 rounded-xl text-[11px] font-black text-white hover:bg-white/[0.06] transition-all">
              <Github className="h-3.5 w-3.5" />
              Github
            </button>
            <button className="flex items-center justify-center gap-2 py-3.5 bg-white/[0.03] border border-white/10 rounded-xl text-[11px] font-black text-white hover:bg-white/[0.06] transition-all">
              <Mail className="h-3.5 w-3.5" />
              Google
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] hover:text-white transition-colors"
          >
            {isLogin ? "Need an account? Sign up" : "Already registered? Log in"}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
