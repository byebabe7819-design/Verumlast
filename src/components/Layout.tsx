/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Shield, FileText, Database, Settings, Plus, Upload, Camera, Mic, Archive, FilePlus } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onFabAction: (action: string) => void;
}

export default function Layout({ children, activeTab, setActiveTab, onFabAction }: LayoutProps) {
  const [isFabOpen, setIsFabOpen] = React.useState(false);

  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'seal', icon: Shield, label: 'Seal' },
    { id: 'tax', icon: FileText, label: 'Tax' },
    { id: 'vault', icon: Database, label: 'Vault' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const fabActions = [
    { id: 'upload', icon: Upload, label: 'Upload Evidence' },
    { id: 'scan', icon: Camera, label: 'Scan Document' },
    { id: 'record', icon: Mic, label: 'Record Audio' },
    { id: 'import', icon: Archive, label: 'Import from Vault' },
    { id: 'report', icon: FilePlus, label: 'Create New Report' },
  ];

  return (
    <div className="flex flex-col h-screen bg-[#050505] text-white font-sans overflow-hidden">
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 relative">
        <div className="absolute inset-0 pointer-events-none opacity-5 select-none overflow-hidden">
          <div className="text-[20vw] font-bold rotate-[-30deg] whitespace-nowrap">
            VERUM OMNIS VERUM OMNIS VERUM OMNIS
          </div>
        </div>
        {children}
      </main>

      {/* FAB */}
      <div className="fixed bottom-24 right-6 z-50">
        <AnimatePresence>
          {isFabOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              className="flex flex-col items-end space-y-3 mb-4"
            >
              {fabActions.map((action) => (
                <button
                  key={action.id}
                  onClick={() => {
                    onFabAction(action.id);
                    setIsFabOpen(false);
                  }}
                  className="flex items-center space-x-3 bg-zinc-900 border border-white/10 px-4 py-2 rounded-full shadow-xl hover:bg-zinc-800 transition-colors"
                >
                  <span className="text-sm font-medium">{action.label}</span>
                  <action.icon size={20} className="text-emerald-500" />
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setIsFabOpen(!isFabOpen)}
          className={cn(
            "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300",
            isFabOpen ? "bg-red-500 rotate-45" : "bg-emerald-600 hover:bg-emerald-500"
          )}
        >
          <Plus size={32} />
        </button>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-zinc-950 border-t border-white/5 flex items-center justify-around px-2 z-40">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-col items-center space-y-1 transition-all duration-300 w-16",
              activeTab === tab.id ? "text-emerald-500" : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <tab.icon size={24} />
            <span className="text-[10px] uppercase tracking-wider font-semibold">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="w-1 h-1 bg-emerald-500 rounded-full mt-1"
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
