"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { 
  BrainCircuit, 
  Settings2, 
  Activity,
  Loader2,
  Info,
  ShieldCheck,
  Target,
  Zap,
  ArrowRight,
  ClipboardCheck,
  Thermometer,
  Box,
  Scaling,
  Wrench,
  CheckCircle2,
  Globe,
  AlertCircle
} from "lucide-react"
import { aiPrintOptimizationRecommendations, checkAiStatus, type AiPrintOptimizationRecommendationsOutput } from "@/ai/flows/ai-print-optimization-recommendations"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function PredictPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [prediction, setPrediction] = useState<AiPrintOptimizationRecommendationsOutput | null>(null)
  const [isAiReady, setIsAiReady] = useState<boolean | null>(null)

  const [formData, setFormData] = useState({
    printerModel: "Bambu Lab X1C",
    materialType: "PLA",
    currentTemperature: 210,
    currentBedTemperature: 60,
    currentSpeed: 250,
    currentRetractionDistance: 0.8,
    currentRetractionSpeed: 30,
    failureDescription: "The base of the print is curling up and the nozzle eventually knocks it off.",
    failurePatterns: ["warping"]
  })

  // Proactive AI Status check on mount
  useEffect(() => {
    const initStatus = async () => {
      const ready = await checkAiStatus();
      setIsAiReady(ready);
    };
    initStatus();
  }, []);

  const handleNumericChange = (field: string, value: string) => {
    const parsed = value === "" ? 0 : parseInt(value);
    setFormData(prev => ({
      ...prev,
      [field]: isNaN(parsed) ? 0 : parsed
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setPrediction(null)
    try {
      const result = await aiPrintOptimizationRecommendations(formData)
      setPrediction(result)
      
      if (result.error) {
        toast({
          variant: "destructive",
          title: "AI Engine Alert",
          description: `Key detected but failed: ${result.error.substring(0, 100)}...`
        })
      } else {
        toast({
          title: result.isLiveAi ? "AI Inference Converged" : "Heuristic Synthesis Complete",
          description: result.isLiveAi ? "Deep reasoning model applied to hardware profile." : "Demo mode logic applied to parameters."
        })
      }
      
      // Update local AI status based on real result capabilities
      setIsAiReady(result.isLiveAi || false);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Connection Failed",
        description: "The server action failed to initialize. Please check logs."
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#020203]">
      <div className="fixed inset-0 noise-bg z-50 pointer-events-none" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 md:p-10 relative subtle-scroll">
        <div className="absolute top-0 left-1/4 w-[1000px] h-[600px] bg-primary/5 blur-[180px] pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto space-y-12">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-3">
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 text-primary text-[10px] font-black uppercase tracking-[0.4em]"
              >
                <div className="h-px w-8 bg-primary/30" />
                Inference Engine v2.4
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-headline text-5xl font-black text-white tracking-tighter"
              >
                Predictor Matrix
              </motion.h1>
            </div>

            <div className="flex flex-col items-end gap-3">
               <div className={cn(
                  "flex items-center gap-3 px-6 py-2.5 rounded-2xl border text-[10px] font-black uppercase tracking-widest transition-all duration-500",
                  isAiReady === true ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]" : "bg-white/[0.03] border-white/10 text-muted-foreground"
               )}>
                  <div className="flex items-center gap-2">
                    {isAiReady === true ? (
                      <Globe className="h-3 w-3 text-emerald-500 animate-pulse" />
                    ) : (
                      <Activity className="h-3 w-3 text-muted-foreground" />
                    )}
                    <span>{isAiReady === true ? "Live Intelligence Active" : isAiReady === false ? "Heuristic Logic (Demo)" : "Checking Status..."}</span>
                  </div>
                  <div className="w-px h-3 bg-white/10" />
                  <span className="text-[9px] opacity-60">
                    {isAiReady === true ? "Gemini 2.5 Flash" : "Standby"}
                  </span>
               </div>
               {isAiReady === false && (
                 <motion.p 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   className="text-[9px] text-muted-foreground font-medium max-w-[220px] text-right leading-tight"
                 >
                   Provide a <span className="text-primary">Gemini API Key</span> in .env to unlock deep polymer reasoning.
                 </motion.p>
               )}
            </div>
          </header>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-start">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-[3rem] p-10 premium-border"
            >
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2">
                      Hardware ID <Info className="h-3 w-3 opacity-30" />
                    </label>
                    <input 
                      className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 text-white transition-all font-medium"
                      value={formData.printerModel}
                      onChange={(e) => setFormData({...formData, printerModel: e.target.value})}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Material Substrate</label>
                    <select 
                      className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 text-white transition-all appearance-none font-medium cursor-pointer"
                      value={formData.materialType}
                      onChange={(e) => setFormData({...formData, materialType: e.target.value})}
                    >
                      {['PLA', 'PETG', 'ABS', 'ASA', 'TPU', 'Carbon Fiber'].map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Target Temp (°C)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 text-white transition-all font-medium"
                      value={formData.currentTemperature || ""}
                      onChange={(e) => handleNumericChange("currentTemperature", e.target.value)}
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Flow Velocity (mm/s)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 text-white transition-all font-medium"
                      value={formData.currentSpeed || ""}
                      onChange={(e) => handleNumericChange("currentSpeed", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Contextual Analysis</label>
                  <textarea 
                    className="w-full bg-white/[0.02] border border-white/[0.08] rounded-3xl p-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 text-white min-h-[160px] transition-all resize-none font-medium leading-relaxed"
                    placeholder="Describe failure patterns, environmental factors, or observed hardware behavior..."
                    value={formData.failureDescription}
                    onChange={(e) => setFormData({...formData, failureDescription: e.target.value})}
                  />
                </div>

                <button 
                  disabled={loading}
                  type="submit" 
                  className="w-full py-6 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 disabled:opacity-50 text-[12px] uppercase tracking-[0.4em] violet-glow"
                >
                  {loading ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <>
                      <Zap className="h-4 w-4" />
                      Synthesize Corrections
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            <div className="min-h-[600px] space-y-8">
              <AnimatePresence mode="wait">
                {!prediction && !loading && (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center p-16 glass-card rounded-[3rem] border-dashed border-white/5 bg-transparent"
                  >
                    <div className="h-20 w-20 bg-white/[0.02] border border-white/[0.05] rounded-[2rem] flex items-center justify-center mb-8 shadow-inner">
                      <BrainCircuit className="h-10 w-10 text-muted-foreground/40" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-3">Model Idle</h3>
                    <p className="text-sm text-muted-foreground font-medium max-w-[320px] leading-relaxed">Input telemetry and environmental vectors to initialize the inference engine.</p>
                  </motion.div>
                )}

                {loading && (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center p-16 glass-card rounded-[3rem]"
                  >
                    <div className="relative mb-12">
                      <div className="absolute inset-0 bg-primary/30 blur-[60px] rounded-full animate-pulse" />
                      <Loader2 className="h-20 w-20 text-primary animate-spin relative z-10" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-3">Analyzing Vectors</h3>
                    <p className="text-sm text-muted-foreground font-medium tracking-wide">Cross-referencing 1.2M historical production datasets...</p>
                  </motion.div>
                )}

                {prediction && (
                  <motion.div 
                    key="results"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                  >
                    {prediction.error && (
                      <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-4 flex items-center gap-3">
                        <AlertCircle className="h-4 w-4 text-rose-500" />
                        <p className="text-[11px] font-bold text-rose-200">AI Key Invalid: Falling back to Heuristic Mode.</p>
                      </div>
                    )}
                    
                    <div className="glass-card rounded-[3rem] p-10 premium-border relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
                      
                      <div className="flex items-center justify-between mb-12">
                        <div className="flex items-center gap-3">
                          <Target className="h-5 w-5 text-primary" />
                          <h3 className="font-black uppercase tracking-[0.4em] text-[10px] text-primary">Correction Report</h3>
                        </div>
                        <div className="flex items-center gap-2.5 bg-emerald-500/10 px-4 py-1.5 rounded-full border border-emerald-500/20">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                          <span className="text-[11px] font-black text-emerald-500 uppercase tracking-widest">{(prediction.analysis.confidenceScore * 100).toFixed(1)}% Conf.</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-5 mb-10">
                        {[
                          { label: 'Target Temp', val: prediction.recommendedSettings.nozzleTemperature, unit: '°C', icon: Zap },
                          { label: 'Bed Offset', val: prediction.recommendedSettings.bedTemperature, unit: '°C', icon: Activity },
                          { label: 'Flow Vel.', val: prediction.recommendedSettings.printSpeed, unit: 'mm/s', icon: Target },
                          { label: 'Retraction', val: prediction.recommendedSettings.retractionDistance, unit: 'mm', icon: Settings2 }
                        ].map((item) => (
                          <div 
                            key={item.label} 
                            className="bg-white/[0.02] rounded-[1.5rem] p-6 border border-white/[0.05] group hover:bg-white/[0.04] transition-all"
                          >
                            <p className="text-[9px] text-muted-foreground uppercase font-black tracking-[0.25em] mb-3 flex items-center gap-2">
                              <item.icon className="h-3 w-3 opacity-30" />
                              {item.label}
                            </p>
                            <p className="text-3xl font-headline font-black text-white tracking-tighter group-hover:text-primary transition-colors">
                              {item.val}<span className="text-[14px] text-muted-foreground ml-1.5 font-bold">{item.unit}</span>
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 mb-8 space-y-6">
                        <div className="flex items-center gap-3">
                          <Wrench className="h-4 w-4 text-primary" />
                          <h4 className="text-[10px] font-black text-primary uppercase tracking-widest">Suggested Mechanical Fixtures</h4>
                        </div>
                        <div className="space-y-3">
                          {prediction.analysis.suggestedFixtures?.map((fixture, i) => (
                            <motion.div 
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 * i }}
                              key={fixture} 
                              className="flex items-center gap-4 group"
                            >
                              <div className="h-6 w-6 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                              </div>
                              <span className="text-[13px] font-medium text-slate-200 group-hover:text-white transition-colors">{fixture}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-6 bg-white/[0.02] border border-white/5 rounded-3xl p-8 mb-8">
                        <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">Risk Breakdown</h4>
                        <div className="grid grid-cols-3 gap-6">
                          {[
                            { label: 'Thermal', val: prediction.analysis.riskFactors?.thermal || 0, icon: Thermometer, color: 'text-orange-400' },
                            { label: 'Mechanical', val: prediction.analysis.riskFactors?.mechanical || 0, icon: Scaling, color: 'text-blue-400' },
                            { label: 'Structural', val: prediction.analysis.riskFactors?.structural || 0, icon: Box, color: 'text-emerald-400' }
                          ].map((factor) => (
                            <div key={factor.label} className="space-y-2">
                              <div className="flex items-center justify-between text-[10px] font-bold">
                                <span className="text-muted-foreground">{factor.label}</span>
                                <span className={factor.color}>{factor.val}%</span>
                              </div>
                              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${factor.val}%` }}
                                  className={cn("h-full", factor.label === 'Thermal' ? 'bg-orange-500' : factor.label === 'Mechanical' ? 'bg-blue-500' : 'bg-emerald-500')}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4 mb-8">
                        <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Inference Weights</h4>
                        <div className="space-y-3">
                          {Object.entries(prediction.analysis.featureImportance).map(([feature, weight], i) => (
                            <div key={feature} className="flex items-center gap-4">
                              <span className="text-[11px] font-medium text-slate-400 w-32 truncate">{feature}</span>
                              <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${weight * 100}%` }}
                                  transition={{ delay: 0.1 * i }}
                                  className="h-full bg-primary/60"
                                />
                              </div>
                              <span className="text-[10px] font-black text-white/40 w-8">{(weight * 100).toFixed(0)}%</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-10 border-t border-white/5 flex items-center justify-between">
                        <div className="space-y-1.5">
                          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Classification</p>
                          <p className="text-[14px] font-black text-white">{prediction.analysis.failureClassification}</p>
                        </div>
                        <div className="text-right space-y-2">
                          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Risk Level</p>
                          <span className={cn(
                            "text-[10px] font-black uppercase px-3 py-1 rounded-lg tracking-widest",
                            prediction.analysis.riskLevel === 'High' ? "bg-rose-500/10 text-rose-500 border border-rose-500/20" : "bg-sky-500/10 text-sky-500 border border-sky-500/20"
                          )}>
                            {prediction.analysis.riskLevel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card rounded-[2.5rem] p-10 relative">
                      <div className="flex items-center gap-3 text-muted-foreground mb-6">
                        <ClipboardCheck className="h-5 w-5 text-primary/50" />
                        <h3 className="font-black uppercase tracking-[0.4em] text-[10px]">Synthetic Reasoning</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-300 font-medium italic border-l-3 border-primary/40 pl-8 py-3 bg-white/[0.01] rounded-r-2xl">
                        "{prediction.reasoning}"
                      </p>
                    </div>

                    <button className="w-full py-6 text-[11px] font-black uppercase tracking-[0.5em] text-muted-foreground hover:text-white transition-all flex items-center justify-center gap-4 group hover:bg-white/[0.02] rounded-2xl">
                      Export Parameters <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
