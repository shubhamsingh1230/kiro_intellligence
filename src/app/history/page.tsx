"use client"

import { Sidebar } from "@/components/dashboard/Sidebar"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, MoreHorizontal, FileText, ArrowUpDown, Download } from "lucide-react"
import { motion } from "framer-motion"

const history = [
  { id: 'PR-9281', date: 'Oct 24, 2023', printer: 'Bambu X1-01', material: 'PLA+', status: 'Success', confidence: '99%', risk: 'Low' },
  { id: 'PR-9275', date: 'Oct 23, 2023', printer: 'Voron 2.4-02', material: 'ABS', status: 'Failed', confidence: '82%', risk: 'High' },
  { id: 'PR-9270', date: 'Oct 22, 2023', printer: 'Bambu X1-01', material: 'PETG', status: 'Success', confidence: '95%', risk: 'Low' },
  { id: 'PR-9268', date: 'Oct 22, 2023', printer: 'Prusa MK4-01', material: 'PLA', status: 'Success', confidence: '97%', risk: 'Low' },
  { id: 'PR-9262', date: 'Oct 21, 2023', printer: 'Bambu X1-01', material: 'PLA', status: 'Failed', confidence: '71%', risk: 'Medium' },
  { id: 'PR-9258', date: 'Oct 20, 2023', printer: 'Voron 2.4-01', material: 'ASA', status: 'Success', confidence: '94%', risk: 'Low' },
]

export default function HistoryPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#020203]">
      <div className="fixed inset-0 noise-bg z-50 pointer-events-none" />
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8 md:p-12 relative">
        <div className="absolute top-0 right-1/4 w-[800px] h-[400px] bg-primary/5 blur-[150px] pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto space-y-12">
          <header className="flex items-center justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-primary text-[10px] font-black uppercase tracking-[0.4em]">
                <div className="h-px w-8 bg-primary/30" />
                Archive Logs
              </div>
              <h1 className="font-headline text-5xl font-black text-white tracking-tighter">History</h1>
            </div>
            <button className="px-6 py-4 bg-white/[0.04] border border-white/[0.08] text-white rounded-2xl text-[12px] font-black flex items-center gap-3 hover:bg-white/[0.08] transition-all uppercase tracking-widest shadow-xl">
              <Download className="h-4 w-4" />
              Export Batch
            </button>
          </header>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-[2.5rem] overflow-hidden premium-border"
          >
            <div className="p-6 border-b border-white/[0.05] flex items-center justify-between bg-white/[0.02]">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
                <input 
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl py-4 pl-12 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 text-white font-medium placeholder:text-muted-foreground/40 transition-all"
                  placeholder="Query by ID, hardware, or materialsubstrate..."
                />
              </div>
              <div className="flex gap-4">
                <button className="flex items-center gap-3 px-5 py-4 rounded-2xl border border-white/[0.08] text-[11px] font-black text-muted-foreground hover:text-white hover:bg-white/[0.04] transition-all uppercase tracking-widest">
                  <Filter className="h-4 w-4" />
                  Filter
                </button>
                <button className="flex items-center gap-3 px-5 py-4 rounded-2xl border border-white/[0.08] text-[11px] font-black text-muted-foreground hover:text-white hover:bg-white/[0.04] transition-all uppercase tracking-widest">
                  <ArrowUpDown className="h-4 w-4" />
                  Sort
                </button>
              </div>
            </div>
            
            <Table>
              <TableHeader>
                <TableRow className="border-white/[0.05] hover:bg-transparent px-6">
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-muted-foreground py-6 px-8">Inference ID</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-muted-foreground py-6">Timestamp</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-muted-foreground py-6">Hardware</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-muted-foreground py-6">Substrate</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-muted-foreground py-6">Status</TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-muted-foreground py-6">Conf.</TableHead>
                  <TableHead className="text-right text-[10px] font-black uppercase tracking-widest text-muted-foreground py-6 px-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((print, idx) => (
                  <TableRow key={print.id} className="border-white/[0.04] hover:bg-white/[0.03] transition-colors group">
                    <TableCell className="font-mono text-primary font-bold px-8 py-6">{print.id}</TableCell>
                    <TableCell className="text-slate-400 font-medium">{print.date}</TableCell>
                    <TableCell className="text-white font-black">{print.printer}</TableCell>
                    <TableCell>
                      <span className="text-slate-300 font-bold bg-white/[0.05] px-3 py-1.5 rounded-lg border border-white/[0.08] text-[11px]">
                        {print.material}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge className={idx % 2 === 0 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-4 py-1.5 rounded-xl font-black' : 'bg-rose-500/10 text-rose-400 border-rose-500/20 px-4 py-1.5 rounded-xl font-black'}>
                        {print.status.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-200 font-black tracking-tight">{print.confidence}</TableCell>
                    <TableCell className="text-right px-8">
                      <button className="p-3 hover:bg-white/[0.08] rounded-xl transition-all group-hover:scale-110">
                        <MoreHorizontal className="h-5 w-5 text-muted-foreground group-hover:text-white" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            <div className="p-6 border-t border-white/[0.05] text-center bg-white/[0.01]">
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Showing terminal 50 nodes. Sync PostgreSQL for persistent cloud archive.</p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}