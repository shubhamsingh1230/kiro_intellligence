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
import { Search, Filter, MoreHorizontal, FileText } from "lucide-react"

const history = [
  { id: 'PR-9281', date: 'Oct 24, 2023', printer: 'Bambu X1-01', material: 'PLA+', status: 'Success', confidence: '99%' },
  { id: 'PR-9275', date: 'Oct 23, 2023', printer: 'Voron 2.4-02', material: 'ABS', status: 'Failed', confidence: '82%' },
  { id: 'PR-9270', date: 'Oct 22, 2023', printer: 'Bambu X1-01', material: 'PETG', status: 'Success', confidence: '95%' },
  { id: 'PR-9268', date: 'Oct 22, 2023', printer: 'Prusa MK4-01', material: 'PLA', status: 'Success', confidence: '97%' },
  { id: 'PR-9262', date: 'Oct 21, 2023', printer: 'Bambu X1-01', material: 'PLA', status: 'Failed', confidence: '71%' },
]

export default function HistoryPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <header className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="font-headline text-4xl font-bold text-white tracking-tight">Print History</h1>
              <p className="text-muted-foreground">Comprehensive logs of all predicted and recorded print sessions.</p>
            </div>
            <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Export CSV
            </button>
          </header>

          <div className="glass-card rounded-xl overflow-hidden">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="relative w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  className="w-full bg-background/50 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                  placeholder="Search by ID, Printer or Material..."
                />
              </div>
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 text-sm text-muted-foreground hover:text-white transition-colors">
                <Filter className="h-4 w-4" />
                Advanced Filters
              </button>
            </div>
            <Table>
              <TableHeader>
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-white font-bold">Print ID</TableHead>
                  <TableHead className="text-white font-bold">Date</TableHead>
                  <TableHead className="text-white font-bold">Printer</TableHead>
                  <TableHead className="text-white font-bold">Material</TableHead>
                  <TableHead className="text-white font-bold">Status</TableHead>
                  <TableHead className="text-white font-bold">Confidence</TableHead>
                  <TableHead className="text-right text-white font-bold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((print) => (
                  <TableRow key={print.id} className="border-white/5 hover:bg-white/5 transition-colors">
                    <TableCell className="font-mono text-primary">{print.id}</TableCell>
                    <TableCell className="text-slate-300">{print.date}</TableCell>
                    <TableCell className="text-white">{print.printer}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="border-white/10 text-slate-300">
                        {print.material}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={print.status === 'Success' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}>
                        {print.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-slate-300 font-medium">{print.confidence}</TableCell>
                    <TableCell className="text-right">
                      <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="p-4 border-t border-white/5 text-center">
              <p className="text-xs text-muted-foreground">Showing last 50 prints. Connect PostgreSQL for full history access.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
