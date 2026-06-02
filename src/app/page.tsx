import Link from "next/link"
import { ArrowRight, Box, BrainCircuit, ShieldCheck, Zap } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />

      <nav className="fixed top-0 w-full glass-panel z-50">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <Box className="h-5 w-5 text-white" />
            </div>
            <span className="font-headline text-xl font-bold tracking-tighter text-white">KIRO</span>
          </div>
          <Link href="/dashboard">
            <button className="px-4 py-2 rounded-full border border-white/10 text-sm font-medium text-white hover:bg-white/5 transition-all">
              Launch Dashboard
            </button>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 px-8 py-24 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-in fade-in zoom-in duration-700">
          <Zap className="h-3 w-3" />
          Production-Grade AI Prediction
        </div>
        
        <h1 className="font-headline text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
          Predict failure. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-violet-400 to-primary/50">Maximize yield.</span>
        </h1>
        
        <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-2xl mx-auto">
          KIRO is the world's most advanced 3D printing analytics engine. Powered by XGBoost inference and generative engineering models.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard">
            <button className="group px-8 py-4 bg-primary text-white rounded-xl font-bold violet-glow hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
              Start Analyzing
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <button className="px-8 py-4 bg-white/5 text-white rounded-xl font-bold border border-white/10 hover:bg-white/10 transition-all">
            Schedule Demo
          </button>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: BrainCircuit, title: "XGBoost Core", desc: "98% accuracy in print failure prediction using custom-trained tree models." },
            { icon: ShieldCheck, title: "Enterprise Sec", desc: "Multi-tenant isolation with full audit trails and JWT-based encryption." },
            { icon: Box, title: "Fleet Management", desc: "Real-time telemetry from multiple locations streamed into one source of truth." }
          ].map((feature, i) => (
            <div key={i} className="glass-card p-8 rounded-2xl text-left border-white/5 hover:border-primary/20 transition-all group">
              <div className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
      
      <footer className="mt-auto py-12 text-muted-foreground text-sm border-t border-white/5 w-full text-center">
        © 2024 KIRO Systems Inc. Precision Engineering for Modern Manufacturing.
      </footer>
    </div>
  )
}
