/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Send, User, Bot, Loader2, Shield } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}

export default function ChatScreen() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      text: 'VERUM OMNIS AI FORENSICS FOR TRUTH. How can I help you?',
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const chatRef = React.useRef<any>(null);

  React.useEffect(() => {
    if (!chatRef.current) {
      chatRef.current = ai.chats.create({
        model: "gemini-3.1-pro-preview",
        config: {
          systemInstruction: SYSTEM_PROMPT,
        },
      });
    }
  }, []);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      text: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await chatRef.current.sendMessage({ message: input });
      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        text: result.text,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMsg: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        text: 'An error occurred while processing your request. Please ensure constitutional integrity is maintained.',
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto px-4 pt-8">
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 bg-emerald-600/20 rounded-full flex items-center justify-center mb-4 border border-emerald-500/30">
          <Shield size={40} className="text-emerald-500" />
        </div>
        <h1 className="text-xl font-bold tracking-tighter text-center">VERUM OMNIS AI FORENSICS FOR TRUTH</h1>
        <div className="flex items-center space-x-2 mt-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-xs text-zinc-500 uppercase tracking-widest font-bold">System Online</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 pr-2 scrollbar-hide">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user' ? 'bg-zinc-800' : 'bg-emerald-900/50 border border-emerald-500/30'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} className="text-emerald-500" />}
              </div>
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-zinc-900 text-zinc-200 rounded-tl-none border border-white/5'
              }`}>
                {msg.text}
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center space-x-2 bg-zinc-900 px-4 py-2 rounded-full border border-white/5">
              <Loader2 size={14} className="animate-spin text-emerald-500" />
              <span className="text-xs text-zinc-400 italic">Gemma is analyzing...</span>
            </div>
          </div>
        )}
      </div>

      <div className="py-6">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="How can I help you?"
            className="w-full bg-zinc-900 border border-white/10 rounded-full py-4 pl-6 pr-14 focus:outline-none focus:border-emerald-500/50 transition-colors text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-500 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-all"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-[10px] text-zinc-600 text-center mt-3 uppercase tracking-widest font-medium">
          Stateless Constitutional AI • Version 6.0.1
        </p>
      </div>
    </div>
  );
}

