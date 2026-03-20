/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Database, FileText, Trash2, ExternalLink, ShieldCheck, MapPin, Clock } from 'lucide-react';
import { getAllFromVault, deleteFromVault } from '../services/vaultService';
import { VaultEntry } from '../types';
import { formatTimestamp } from '../services/evidenceService';

export default function VaultScreen() {
  const [entries, setEntries] = React.useState<VaultEntry[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  const loadVault = async () => {
    setIsLoading(true);
    try {
      const data = await getAllFromVault();
      setEntries(data.sort((a, b) => b.timestamp - a.timestamp));
    } catch (error) {
      console.error('Failed to load vault:', error);
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    loadVault();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to permanently delete this evidence? This action cannot be undone.')) {
      await deleteFromVault(id);
      await loadVault();
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Evidence Vault</h1>
          <p className="text-zinc-500 text-sm">Secure, encrypted local storage</p>
        </div>
        <div className="bg-emerald-600/10 border border-emerald-500/20 px-4 py-2 rounded-full flex items-center space-x-2">
          <ShieldCheck size={16} className="text-emerald-500" />
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">Chain of Custody Locked</span>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-20 bg-zinc-900/50 border border-white/5 rounded-3xl">
          <Database size={48} className="mx-auto text-zinc-700 mb-4" />
          <p className="text-zinc-500">No evidence recorded in the vault.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-zinc-900 border border-white/5 rounded-2xl p-5 hover:border-white/10 transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-emerald-500">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-100 group-hover:text-white transition-colors">{entry.file.name}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                      <div className="flex items-center text-xs text-zinc-500">
                        <Clock size={12} className="mr-1" />
                        {formatTimestamp(entry.timestamp)}
                      </div>
                      {entry.file.gps && (
                        <div className="flex items-center text-xs text-zinc-500">
                          <MapPin size={12} className="mr-1" />
                          {entry.file.gps.latitude.toFixed(4)}, {entry.file.gps.longitude.toFixed(4)}
                        </div>
                      )}
                    </div>
                    <div className="mt-3 font-mono text-[10px] text-zinc-600 break-all bg-black/30 p-2 rounded-lg">
                      SHA-512: {entry.file.hash}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                  <button className="p-2 text-zinc-500 hover:text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-all">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
              
              {entry.findings && (
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                      entry.findings.verdict_classification === 'FRAUD_DETECTED' 
                        ? 'bg-red-500/20 text-red-500' 
                        : entry.findings.verdict_classification === 'NO_FRAUD'
                        ? 'bg-emerald-500/20 text-emerald-500'
                        : 'bg-zinc-500/20 text-zinc-500'
                    }`}>
                      {entry.findings.verdict_classification.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                      Integrity Score: {entry.findings.integrity_score}%
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
