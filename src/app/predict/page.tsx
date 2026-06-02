"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { 
  BrainCircuit, 
  Sparkles, 
  Settings2, 
  Activity,
  Loader2,
  ChevronRight,
  Info,
  ShieldCheck,
  Target
} from "lucide-react"
import { aiPrintOptimizationRecommendations, type AiPrintOptimizationRecommendationsOutput } from "@/ai/flows/ai-print-optimization-recommendations"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function PredictPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [prediction, setPrediction] = useState<AiPrintOptimizationRecommendationsOutput | null>(null)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const result = await aiPrintOptimizationRecommendations(formData)
      setPrediction(result)
      toast({
        title: "Model Convergence Successful",
        description: "Optimized parameters have been calculated based on fleet history."
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Inference Error",
        description: "Failed to establish connection with the AI engine."
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#020203]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 md:p-10">
        <div className="max-w-6xl mx-auto space-y-10">
          <header className="flex flex-col gap-2">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-[0.2em]"
            >
              <Activity className="h-3 w-3" />
              Inference Engine
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-headline text-4xl font-black text-white tracking-tight flex items-center gap-3"
            >
              Optimization Matrix
            </motion.h1>
            <p className="text-muted-foreground text-sm font-medium">Connect environmental and hardware telemetry to calculate corrective vectors.</p>
          </header>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            {/* Form Section */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-[2.5rem] p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                      Hardware Profile <Info className="h-3 w-3 opacity-50" />
                    </label>
                    <input 
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-all"
                      value={formData.printerModel}
                      onChange={(e) => setFormData({...formData, printerModel: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Material Substrate</label>
                    <select 
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-all appearance-none"
                      value={formData.materialType}
                      onChange={(e) => setFormData({...formData, materialType: e.target.value})}
                    >
                      <option value="PLA">PLA</option>
                      <option value="PETG">PETG</option>
                      <option value="ABS">ABS</option>
                      <option value="ASA">ASA</option>
                      <option value="TPU">TPU</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Nozzle Matrix (°C)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-all"
                      value={formData.currentTemperature}
                      onChange={(e) => setFormData({...formData, currentTemperature: parseInt(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Flow Velocity (mm/s)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white transition-all"
                      value={formData.currentSpeed}
                      onChange={(e) => setFormData({...formData, currentSpeed: parseInt(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Anomaly Description</label>
                  <textarea 
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white min-h-[120px] transition-all resize-none"
                    placeholder="Provide telemetry context or observed behavioral patterns..."
                    value={formData.failureDescription}
                    onChange={(e) => setFormData({...formData, failureDescription: e.target.value})}
                  />
                </div>

                <button 
                  disabled={loading}
                  type="submit" 
                  className="w-full py-5 bg-primary text-white rounded-2xl font-black violet-glow hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 text-sm uppercase tracking-widest"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Synthesize Adjustments
                    </>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Results Section */}
            <div className="space-y-6">
              <AnimatePresence mode="wait">
                {!prediction && !loading && (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center p-12 glass-card rounded-[2.5rem] border-dashed border-white/5"
                  >
                    <div className="h-16 w-16 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-center mb-6">
                      <BrainCircuit className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-xl font-bold text-white mb-2">Matrix Inactive</p>
                    <p className="text-sm text-muted-foreground font-medium max-w-[280px]">Run the engine to generate optimized corrective parameters.</p>
                  </motion.div>
                )}

                {loading && (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-center p-12 glass-card rounded-[2.5rem] border-dashed border-white/5"
                  >
                    <div className="relative mb-8">
                      <Loader2 className="h-16 w-16 text-primary animate-spin" />
                      <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                    </div>
                    <p className="text-xl font-bold text-white mb-2">Analyzing Vectors</p>
                    <p className="text-sm text-muted-foreground font-medium">Cross-referencing 500k+ historical datasets...</p>
                  </motion.div>
                )}

                {prediction && (
                  <motion.div 
                    key="results"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div className="glass-card rounded-[2.5rem] p-8 border-primary/20 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
                      
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2 text-primary">
                          <Target className="h-4 w-4" />
                          <h3 className="font-bold uppercase tracking-[0.2em] text-[10px]">Correction Matrix</h3>
                        </div>
                        <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                          <ShieldCheck className="h-3 w-3 text-emerald-500" />
                          <span className="text-[10px] font-bold text-emerald-500">{(prediction.analysis.confidenceScore * 100).toFixed(1)}% Confidence</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { label: 'Target Temp', val: prediction.recommendedSettings.nozzleTemperature, unit: '°C' },
                          { label: 'Bed Offset', val: prediction.recommendedSettings.bedTemperature, unit: '°C' },
                          { label: 'Flow Velocity', val: prediction.recommendedSettings.printSpeed, unit: 'mm/s' },
                          { label: 'Retraction', val: prediction.recommendedSettings.retractionDistance, unit: 'mm' }
                        ].map((item, idx) => (
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * idx }}
                            key={item.label} 
                            className="bg-white/[0.03] rounded-2xl p-5 border border-white/[0.05] group hover:bg-white/[0.06] transition-all"
                          >
                            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">{item.label}</p>
                            <p className="text-2xl font-headline font-black text-white tracking-tighter group-hover:text-primary transition-colors">
                              {item.val}<span className="text-sm text-muted-foreground ml-1">{item.unit}</span>
                            </p>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Classification</p>
                          <p className="text-sm font-bold text-white">{prediction.analysis.failureClassification}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Risk Vector</p>
                          <span className={cn(
                            "text-[10px] font-black uppercase px-2 py-0.5 rounded",
                            prediction.analysis.riskLevel === 'High' ? "bg-rose-500/20 text-rose-500" : "bg-sky-500/20 text-sky-500"
                          )}>
                            {prediction.analysis.riskLevel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card rounded-[2.5rem] p-8">
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <Activity className="h-4 w-4" />
                        <h3 className="font-bold uppercase tracking-[0.2em] text-[10px]">Synthetic Reasoning</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-300 font-medium italic border-l-2 border-primary/30 pl-6 py-2">
                        "{prediction.reasoning}"
                      </p>
                    </div>

                    <button className="w-full py-4 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-white transition-colors flex items-center justify-center gap-2 group">
                      Export Parameters <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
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
