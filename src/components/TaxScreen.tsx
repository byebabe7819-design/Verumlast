/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { FileText, Search, AlertCircle, CheckCircle2, TrendingDown } from 'lucide-react';

export default function TaxScreen() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-12">
        <h1 className="text-2xl font-bold tracking-tight">Tax Forensics</h1>
        <p className="text-zinc-500 text-sm">Specialized B6 Financial Brain module</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex items-center space-x-3 text-emerald-500">
            <Search size={20} />
            <h2 className="font-bold uppercase tracking-widest text-xs">Analysis Tools</h2>
          </div>
          
          <div className="space-y-3">
            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-left p-4 rounded-2xl border border-white/5 transition-all group">
              <h3 className="font-bold text-sm mb-1 group-hover:text-emerald-400 transition-colors">Flag Suspicious Transactions</h3>
              <p className="text-xs text-zinc-500">Detect anomalies in bank statements and invoices</p>
            </button>
            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-left p-4 rounded-2xl border border-white/5 transition-all group">
              <h3 className="font-bold text-sm mb-1 group-hover:text-emerald-400 transition-colors">Track Unlawful Deductions</h3>
              <p className="text-xs text-zinc-500">Identify non-compliant tax claims and write-offs</p>
            </button>
            <button className="w-full bg-zinc-800 hover:bg-zinc-700 text-left p-4 rounded-2xl border border-white/5 transition-all group">
              <h3 className="font-bold text-sm mb-1 group-hover:text-emerald-400 transition-colors">Generate SARS Report</h3>
              <p className="text-xs text-zinc-500">Produce court-ready financial forensic packages</p>
            </button>
          </div>
        </div>

        <div className="bg-zinc-900 border border-white/5 rounded-3xl p-6 space-y-6">
          <div className="flex items-center space-x-3 text-zinc-500">
            <TrendingDown size={20} />
            <h2 className="font-bold uppercase tracking-widest text-xs">Recent Findings</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
              <AlertCircle size={16} className="text-red-500 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-red-200">Unlawful Extraction Detected</p>
                <p className="text-[10px] text-red-400/80 mt-0.5">R12,600,000 in "Site Fees" lacking contractual basis.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
              <CheckCircle2 size={16} className="text-emerald-500 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-emerald-200">VAT Compliance Verified</p>
                <p className="text-[10px] text-emerald-400/80 mt-0.5">All input tax claims anchored to verified invoices.</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <div className="bg-black/40 p-4 rounded-2xl border border-white/5">
              <div className="flex justify-between items-end mb-2">
                <span className="text-[10px] uppercase text-zinc-500 font-bold">Financial Integrity Index</span>
                <span className="text-lg font-bold text-emerald-500">94.2</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[94.2%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
