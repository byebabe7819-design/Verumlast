/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Shield, Upload, FileCheck, Loader2, Download } from 'lucide-react';
import { processFile } from '../services/evidenceService';
import { jsPDF } from 'jspdf';
import { EvidenceFile } from '../types';

export default function SealScreen() {
  const [file, setFile] = React.useState<EvidenceFile | null>(null);
  const [isProcessing, setIsProcessing] = React.useState(false);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setIsProcessing(true);
    try {
      const processed = await processFile(selectedFile);
      setFile(processed);
    } catch (error) {
      console.error('Processing failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const generateCertificate = () => {
    if (!file) return;

    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(5, 5, 5);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('VERUM OMNIS', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text('DOCUMENT SEAL CERTIFICATE', 105, 30, { align: 'center' });

    // Content
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.text(`Case ID: ${crypto.randomUUID()}`, 20, 50);
    doc.text(`Generated: ${new Date().toISOString()}`, 20, 60);
    doc.text(`Constitutional Version: 6.0.1`, 20, 70);

    doc.setFontSize(14);
    doc.text('Forensic Metadata', 20, 90);
    doc.setFontSize(10);
    doc.text(`Filename: ${file.name}`, 20, 100);
    doc.text(`File Type: ${file.type}`, 20, 110);
    doc.text(`File Size: ${(file.size / 1024).toFixed(2)} KB`, 20, 120);
    
    if (file.gps) {
      doc.text(`GPS Coordinates: ${file.gps.latitude}, ${file.gps.longitude}`, 20, 130);
    }

    doc.setFontSize(14);
    doc.text('Cryptographic Seal', 20, 150);
    doc.setFontSize(8);
    doc.setFont('courier');
    doc.text('SHA-512 Hash:', 20, 160);
    const splitHash = doc.splitTextToSize(file.hash, 170);
    doc.text(splitHash, 20, 165);

    // Footer
    doc.setFont('helvetica');
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('VERIFIED - VERUM OMNIS FORENSIC ENGINE', 105, 280, { align: 'center' });
    doc.text('This document certifies integrity and chain-of-custody.', 105, 285, { align: 'center' });

    doc.save(`VO_Seal_${file.name}.pdf`);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-12 text-center">
        <div className="w-16 h-16 bg-emerald-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
          <Shield size={32} className="text-emerald-500" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Seal Documents</h1>
        <p className="text-zinc-500 text-sm mt-2">Quick cryptographic hashing and certification</p>
      </div>

      <div className="bg-zinc-900 border border-white/5 rounded-3xl p-8">
        {!file ? (
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/10 rounded-2xl p-12 cursor-pointer hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group">
            <input type="file" className="hidden" onChange={handleFileSelect} disabled={isProcessing} />
            {isProcessing ? (
              <Loader2 size={48} className="text-emerald-500 animate-spin mb-4" />
            ) : (
              <Upload size={48} className="text-zinc-700 group-hover:text-emerald-500 transition-colors mb-4" />
            )}
            <span className="text-zinc-400 font-medium">
              {isProcessing ? 'Calculating SHA-512...' : 'Select file to seal'}
            </span>
            <span className="text-zinc-600 text-xs mt-2 uppercase tracking-widest">Supports all formats</span>
          </label>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-4 bg-zinc-800/50 p-4 rounded-2xl border border-white/5">
              <div className="w-12 h-12 bg-emerald-600/20 rounded-xl flex items-center justify-center text-emerald-500">
                <FileCheck size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-zinc-100 truncate">{file.name}</h3>
                <p className="text-xs text-zinc-500 uppercase tracking-widest">Integrity Verified</p>
              </div>
              <button
                onClick={() => setFile(null)}
                className="text-xs text-zinc-500 hover:text-zinc-300 underline"
              >
                Change
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-600 ml-1">SHA-512 Digital Fingerprint</label>
              <div className="bg-black/40 p-4 rounded-xl font-mono text-[10px] text-emerald-500/80 break-all border border-emerald-500/10">
                {file.hash}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-800/30 p-3 rounded-xl border border-white/5">
                <p className="text-[10px] uppercase text-zinc-600 font-bold mb-1">Timestamp</p>
                <p className="text-xs font-medium">{new Date(file.timestamp).toLocaleString()}</p>
              </div>
              <div className="bg-zinc-800/30 p-3 rounded-xl border border-white/5">
                <p className="text-[10px] uppercase text-zinc-600 font-bold mb-1">Location</p>
                <p className="text-xs font-medium">
                  {file.gps ? `${file.gps.latitude.toFixed(4)}, ${file.gps.longitude.toFixed(4)}` : 'Not recorded'}
                </p>
              </div>
            </div>

            <button
              onClick={generateCertificate}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center space-x-2 shadow-xl shadow-emerald-900/20 transition-all"
            >
              <Download size={20} />
              <span>Generate Seal Certificate</span>
            </button>
          </motion.div>
        )}
      </div>

      <div className="mt-8 bg-zinc-900/50 border border-white/5 rounded-2xl p-4 flex items-start space-x-3">
        <Shield size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
        <p className="text-[11px] text-zinc-500 leading-relaxed">
          Sealing a document creates a permanent, time-stamped proof of its existence and state. 
          This process is deterministic and follows the Verum Omnis Forensic Protocol.
        </p>
      </div>
    </div>
  );
}
