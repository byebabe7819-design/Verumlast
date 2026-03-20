/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Layout from './components/Layout';
import ChatScreen from './components/ChatScreen';
import SealScreen from './components/SealScreen';
import TaxScreen from './components/TaxScreen';
import VaultScreen from './components/VaultScreen';
import SettingsScreen from './components/SettingsScreen';
import { processFile } from './services/evidenceService';
import { runForensicAnalysis } from './services/forensicEngine';
import { saveToVault } from './services/vaultService';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('home');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [analysisStep, setAnalysisStep] = React.useState('');
  const [brainIndex, setBrainIndex] = React.useState(0);

  const brains = [
    'Contradiction Engine',
    'Document Forensics',
    'Comms Integrity',
    'Linguistics',
    'Timeline/Geo',
    'Financial Brain',
    'Legal Mapping',
    'Audio Forensics',
    'R&D Advisory'
  ];

  const handleFabAction = async (action: string) => {
    if (action === 'upload' || action === 'scan') {
      const input = document.createElement('input');
      input.type = 'file';
      input.onchange = async (e: any) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsAnalyzing(true);
        setAnalysisStep('Ingesting evidence...');
        
        try {
          const processedFile = await processFile(file);
          
          // Simulate the 9-brain analysis progress
          for (let i = 0; i < brains.length; i++) {
            setBrainIndex(i + 1);
            setAnalysisStep(`Brain ${i + 1}/9: ${brains[i]}`);
            await new Promise(r => setTimeout(r, 800));
          }

          setAnalysisStep('Generating forensic report...');
          // In a real app, we'd extract text from the file. Here we'll just use the filename as a proxy.
          const findings = await runForensicAnalysis(`Evidence file: ${file.name}`, [processedFile.hash]);
          
          await saveToVault({
            id: crypto.randomUUID(),
            file: processedFile,
            findings,
            timestamp: Date.now(),
            tags: [],
          });

          setAnalysisStep('Analysis complete. Evidence secured in vault.');
          await new Promise(r => setTimeout(r, 1500));
          setActiveTab('vault');
        } catch (error) {
          console.error('Analysis failed:', error);
          setAnalysisStep('Analysis failed. Constitutional violation detected.');
          await new Promise(r => setTimeout(r, 2000));
        } finally {
          setIsAnalyzing(false);
          setBrainIndex(0);
        }
      };
      input.click();
    }
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return <ChatScreen />;
      case 'seal': return <SealScreen />;
      case 'tax': return <TaxScreen />;
      case 'vault': return <VaultScreen />;
      case 'settings': return <SettingsScreen />;
      default: return <ChatScreen />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} onFabAction={handleFabAction}>
      {renderScreen()}

      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="relative mb-12">
              <div className="w-32 h-32 border-4 border-emerald-500/20 rounded-full" />
              <motion.div 
                className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <ShieldCheck size={48} className="text-emerald-500" />
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-2 tracking-tight">Forensic Analysis in Progress</h2>
            <p className="text-emerald-500 font-mono text-sm mb-8">{analysisStep}</p>

            <div className="w-full max-w-xs bg-zinc-900 h-1.5 rounded-full overflow-hidden mb-12">
              <motion.div 
                className="h-full bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${(brainIndex / 9) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
              {brains.map((name, i) => (
                <div key={name} className="flex flex-col items-center space-y-2">
                  <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${
                    brainIndex > i ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-zinc-800'
                  }`} />
                  <span className={`text-[8px] uppercase tracking-widest font-bold ${
                    brainIndex > i ? 'text-emerald-500' : 'text-zinc-600'
                  }`}>{name.split(' ')[0]}</span>
                </div>
              ))}
            </div>

            <div className="mt-16 flex items-center space-x-2 text-zinc-500">
              <AlertTriangle size={14} />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Stateless Execution Mode</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
