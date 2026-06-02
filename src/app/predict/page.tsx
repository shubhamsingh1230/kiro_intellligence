"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { 
  BrainCircuit, 
  Sparkles, 
  Thermometer, 
  Settings2, 
  Activity,
  ChevronRight,
  Loader2
} from "lucide-react"
import { aiPrintOptimizationRecommendations, type AiPrintOptimizationRecommendationsOutput } from "@/ai/flows/ai-print-optimization-recommendations"
import { useToast } from "@/hooks/use-toast"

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
        title: "Optimization Generated",
        description: "AI has analyzed your print parameters and suggested fixes."
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Failed to connect to the prediction engine."
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <header className="flex flex-col gap-2">
            <h1 className="font-headline text-4xl font-bold text-white tracking-tight flex items-center gap-3">
              <BrainCircuit className="h-10 w-10 text-primary" />
              Failure Predictor
            </h1>
            <p className="text-muted-foreground">Input parameters to calculate failure probability and receive AI-driven optimizations.</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glass-card rounded-xl p-6 border-white/10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Printer Model</label>
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                      value={formData.printerModel}
                      onChange={(e) => setFormData({...formData, printerModel: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Material Type</label>
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                      value={formData.materialType}
                      onChange={(e) => setFormData({...formData, materialType: e.target.value})}
                    >
                      <option value="PLA">PLA</option>
                      <option value="PETG">PETG</option>
                      <option value="ABS">ABS</option>
                      <option value="ASA">ASA</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Nozzle Temp (°C)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                      value={formData.currentTemperature}
                      onChange={(e) => setFormData({...formData, currentTemperature: parseInt(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Speed (mm/s)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                      value={formData.currentSpeed}
                      onChange={(e) => setFormData({...formData, currentSpeed: parseInt(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Observed Failure Description</label>
                  <textarea 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white min-h-[100px]"
                    placeholder="Describe what went wrong..."
                    value={formData.failureDescription}
                    onChange={(e) => setFormData({...formData, failureDescription: e.target.value})}
                  />
                </div>

                <button 
                  disabled={loading}
                  type="submit" 
                  className="w-full py-4 bg-primary text-white rounded-lg font-bold violet-glow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Run AI Inference
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="space-y-6">
              {!prediction && !loading && (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 glass-card border-dashed rounded-xl opacity-50">
                  <Activity className="h-16 w-16 mb-4 text-muted-foreground" />
                  <p className="text-lg font-medium">Awaiting Inference Data</p>
                  <p className="text-sm text-muted-foreground">Run the model to see results and recommendations.</p>
                </div>
              )}

              {loading && (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 glass-card border-dashed rounded-xl">
                  <Loader2 className="h-16 w-16 mb-4 text-primary animate-spin" />
                  <p className="text-lg font-medium">Crunching Fleet Data...</p>
                  <p className="text-sm text-muted-foreground">Analyzing patterns against 50k+ historical samples.</p>
                </div>
              )}

              {prediction && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  {/* Results Card */}
                  <div className="glass-card rounded-xl p-6 border-primary/20 bg-primary/5">
                    <div className="flex items-center gap-2 text-primary mb-4">
                      <Settings2 className="h-5 w-5" />
                      <h3 className="font-semibold uppercase tracking-wider text-xs">Optimized Settings</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'Nozzle Temp', val: prediction.recommendedSettings.nozzleTemperature, unit: '°C' },
                        { label: 'Bed Temp', val: prediction.recommendedSettings.bedTemperature, unit: '°C' },
                        { label: 'Print Speed', val: prediction.recommendedSettings.printSpeed, unit: 'mm/s' },
                        { label: 'Retraction', val: prediction.recommendedSettings.retractionDistance, unit: 'mm' }
                      ].map((item) => (
                        <div key={item.label} className="bg-white/5 rounded-lg p-3 border border-white/5">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">{item.label}</p>
                          <p className="text-xl font-headline font-bold text-white">{item.val}{item.unit}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reasoning Card */}
                  <div className="glass-card rounded-xl p-6 border-white/10">
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <Activity className="h-5 w-5" />
                      <h3 className="font-semibold uppercase tracking-wider text-xs">AI Reasoning</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300 italic">
                      "{prediction.reasoning}"
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
