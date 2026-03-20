/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Lock, Globe, Bell, Info, Fingerprint, Trash2 } from 'lucide-react';

export default function SettingsScreen() {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-12">
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-zinc-500 text-sm">System configuration and security</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-600 ml-1">Security & Access</h2>
          <div className="bg-zinc-900 border border-white/5 rounded-3xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <Fingerprint size={20} className="text-emerald-500" />
                <div>
                  <p className="text-sm font-bold">Biometric Authentication</p>
                  <p className="text-[10px] text-zinc-500">Require fingerprint to unlock vault</p>
                </div>
              </div>
              <div className="w-10 h-5 bg-emerald-600 rounded-full relative">
                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between p-5 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <Lock size={20} className="text-zinc-500" />
                <div>
                  <p className="text-sm font-bold">Encrypted Storage</p>
                  <p className="text-[10px] text-zinc-500">AES-256-GCM hardware-backed keys</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-500 uppercase">Active</span>
            </div>
            <div className="flex items-center justify-between p-5 hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="flex items-center space-x-4">
                <Trash2 size={20} className="text-zinc-500 group-hover:text-red-500 transition-colors" />
                <div>
                  <p className="text-sm font-bold group-hover:text-red-400 transition-colors">Wipe All Data</p>
                  <p className="text-[10px] text-zinc-500">Permanent zeroization of all records</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-600 ml-1">Forensic Engine</h2>
          <div className="bg-zinc-900 border border-white/5 rounded-3xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <Globe size={20} className="text-zinc-500" />
                <div>
                  <p className="text-sm font-bold">Jurisdiction</p>
                  <p className="text-[10px] text-zinc-500">South Africa (ECT Act, PRECCA, POCA)</p>
                </div>
              </div>
              <span className="text-xs text-zinc-400">Change</span>
            </div>
            <div className="flex items-center justify-between p-5 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <Shield size={20} className="text-zinc-500" />
                <div>
                  <p className="text-sm font-bold">Constitution Version</p>
                  <p className="text-[10px] text-zinc-500">v6.0.1 (Ratified March 2026)</p>
                </div>
              </div>
              <span className="text-xs text-zinc-400 font-mono">0x8df1...24c0</span>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-600 ml-1">About</h2>
          <div className="bg-zinc-900 border border-white/5 rounded-3xl overflow-hidden">
            <div className="p-5 space-y-4">
              <div className="flex items-center space-x-4">
                <Info size={20} className="text-zinc-500" />
                <div>
                  <p className="text-sm font-bold">Verum Omnis v1.0.0</p>
                  <p className="text-[10px] text-zinc-500">Developed by Verum Omnis Foundation</p>
                </div>
              </div>
              <p className="text-[10px] text-zinc-600 leading-relaxed italic">
                "Truth without unity is conflict. Unity without truth is corruption. We choose both."
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
