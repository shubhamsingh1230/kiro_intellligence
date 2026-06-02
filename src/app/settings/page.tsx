"use client"

import { Sidebar } from "@/components/dashboard/Sidebar"
import { motion } from "framer-motion"
import { Settings, User, Shield, Bell, Cpu, Save } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#020203]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-10">
          <header className="space-y-2">
            <h1 className="font-headline text-4xl font-bold text-white tracking-tight flex items-center gap-3">
              <Settings className="h-10 w-10 text-primary" />
              System Settings
            </h1>
            <p className="text-muted-foreground">Manage your hardware profiles and security parameters.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <nav className="space-y-1">
              {[
                { name: 'Profile', icon: User, active: true },
                { name: 'Security', icon: Shield },
                { name: 'Notifications', icon: Bell },
                { name: 'Hardware API', icon: Cpu },
              ].map((item) => (
                <button 
                  key={item.name}
                  className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    item.active ? 'bg-white/5 text-white border border-white/10' : 'text-muted-foreground hover:bg-white/[0.02]'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </button>
              ))}
            </nav>

            <div className="md:col-span-3 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-[2rem] p-10 space-y-8"
              >
                <section className="space-y-6">
                  <h3 className="text-xl font-bold text-white tracking-tight">Public Profile</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Display Name</label>
                      <input className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50" defaultValue="Senior Engineer" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Organization</label>
                      <input className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50" defaultValue="Precision Systems" />
                    </div>
                  </div>
                </section>

                <section className="space-y-6 pt-6 border-t border-white/5">
                  <h3 className="text-xl font-bold text-white tracking-tight">AI Preferences</h3>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                    <div>
                      <p className="text-sm font-bold text-white">Aggressive Failure Detection</p>
                      <p className="text-[11px] text-muted-foreground">Increases model sensitivity to minor stringing anomalies.</p>
                    </div>
                    <div className="h-6 w-11 bg-primary rounded-full relative p-1 cursor-pointer">
                      <div className="h-4 w-4 bg-white rounded-full ml-auto shadow-lg" />
                    </div>
                  </div>
                </section>

                <button className="w-full py-4 bg-primary text-white rounded-xl font-black flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.98] transition-all">
                  <Save className="h-4 w-4" />
                  Apply Changes
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
