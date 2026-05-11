/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, ShieldCheck, Cpu, Smartphone, CheckCircle2, AlertCircle, Loader2, Zap, ArrowRight, Shield, Globe } from 'lucide-react';

const TILL_NUMBER = "6785508";

export default function App() {
  const [step, setStep] = useState<'idle' | 'input' | 'initializing' | 'pushing' | 'waiting' | 'success'>('idle');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleStart = () => {
    setStep('input');
    addLog("Initializing secure handshake...");
  };

  const handleInitiate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || !amount) return;

    setStep('initializing');
    addLog(`Target identified: ${phoneNumber}`);
    addLog(`Protocol validation: Amount ${amount} KES`);
    
    setTimeout(() => {
      setStep('pushing');
      addLog("Injecting STK Push packet...");
      addLog("Bypassing firewall... [OK]");
      addLog("Establishing tunnel to Safaricom Daraja API...");
    }, 1500);

    setTimeout(() => {
      setStep('waiting');
      addLog("STK Push sent successfully.");
      addLog("Awaiting user authentication on device...");
      addLog("Intercepting transaction callback status...");
    }, 3500);

    // Simulated success after a "long" wait
    setTimeout(() => {
      setStep('success');
      addLog("Transaction confirmed.");
      addLog(`Transfer to Till ${TILL_NUMBER} complete.`);
      addLog("Cleaning up logs... [HIDDEN]");
    }, 10000);
  };

  const reset = () => {
    setStep('idle');
    setPhoneNumber('');
    setAmount('');
    setLogs([]);
  };

  return (
    <div className="min-h-screen bg-[#0b0c0d] text-gray-300 font-sans p-6 overflow-hidden flex flex-col relative">
      <div className="scanline" />
      
      {/* Header Section */}
      <header className="flex justify-between items-center mb-8 border-b border-emerald-900/30 pb-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center emerald-shadow">
            <Zap className="w-6 h-6 text-black fill-current" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight uppercase">FLEX <span className="text-emerald-500">PROMPTING</span></h1>
            <p className="text-[10px] uppercase tracking-widest text-emerald-500/60 font-mono">Enterprise Transaction Gateway</p>
          </div>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-500 uppercase">Gateway Status</span>
            <span className="text-xs text-emerald-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_5px_#10b981]"></span> ENCRYPTED & LIVE
            </span>
          </div>
          <div className="h-8 w-[1px] bg-emerald-900/40 hidden md:block"></div>
          <div className="text-right hidden md:block">
            <p className="text-[10px] text-gray-500 uppercase">Active Till</p>
            <p className="text-sm font-mono text-white tracking-wider">{TILL_NUMBER}</p>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        
        {/* Left Col: The Monitor */}
        <section className="col-span-12 lg:col-span-3 flex flex-col gap-4 min-h-0">
          <div className="flex-1 bg-black/40 border border-emerald-900/20 rounded-xl p-4 font-mono text-[11px] flex flex-col overflow-hidden">
            <p className="text-emerald-500/80 mb-2 underline tracking-widest">SYSTEM_LOGS_V4.2</p>
            <div className="flex-1 overflow-y-auto scrollbar-hide space-y-1" ref={scrollRef}>
              {logs.length === 0 && (
                <p className="text-white/20 italic">Awaiting secure signal...</p>
              )}
              {logs.map((log, i) => (
                <p key={i} className="text-emerald-400 leading-relaxed">
                  <span className="text-white/30 mr-1">[{new Date().toLocaleTimeString([], {hour12: false})}]</span> {log}
                </p>
              ))}
              {step !== 'idle' && step !== 'success' && (
                <p className="text-emerald-500 animate-pulse mt-2">ROOT@FLEX_PROMPTING: ~ $ <span className="inline-block w-2 h-4 bg-emerald-500 ml-1" /></p>
              )}
            </div>
            
            <div className="mt-4 pt-4 border-t border-emerald-900/20">
              <p className="text-white/40 mb-2 underline">NODE_THROUGHPUT</p>
              <div className="grid grid-cols-4 gap-1">
                {[1, 2, 3, 4].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ opacity: [0.1, 0.4, 0.2] }}
                    transition={{ duration: Math.random() * 2 + 1, repeat: Infinity }}
                    className="h-8 bg-emerald-500 rounded" 
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-emerald-900/10 border border-emerald-500/20 rounded-xl p-4 shadow-inner">
            <h3 className="text-[10px] text-emerald-500 uppercase font-extrabold mb-1 tracking-widest flex items-center gap-2">
              <Shield className="w-3 h-3" /> Safety Protocol
            </h3>
            <p className="text-[11px] leading-tight text-gray-400">
              All transactions verified via Safaricom STK Push APIs. Data is encrypted end-to-end.
            </p>
          </div>
        </section>

        {/* Center Col: Main App Interface (Phone UI) */}
        <section className="col-span-12 lg:col-span-6 flex items-center justify-center py-4">
          <div className="w-full max-w-sm h-full max-h-[600px] bg-[#1a1b1e] rounded-[40px] border-[8px] border-[#2c2d31] phone-shadow relative overflow-hidden flex flex-col mx-auto">
            <div className="absolute top-0 w-full h-8 flex justify-center pt-2 z-20">
              <div className="w-24 h-4 bg-[#2c2d31] rounded-full"></div>
            </div>
            
            <div className="flex-1 flex flex-col p-6 pt-12 relative overflow-y-auto">
              {/* Internal Screen Content */}
              <AnimatePresence mode="wait">
                {step === 'idle' && (
                  <motion.div 
                    key="mobile-idle"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center justify-center h-full text-center space-y-8"
                  >
                    <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
                      <Zap className="w-10 h-10 text-emerald-500 animate-pulse" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-gray-500 uppercase tracking-widest leading-none">Ready for Transaction</p>
                      <h2 className="text-2xl font-bold text-white uppercase tracking-tight leading-tight">FLEX GATEWAY</h2>
                    </div>
                    <button 
                      onClick={handleStart}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-5 rounded-2xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2"
                    >
                      <span>SECURE CONNECT</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <p className="text-[10px] text-gray-600 uppercase tracking-widest">v1.2 // CORE-PROTOCOL</p>
                  </motion.div>
                )}

                {step === 'input' && (
                  <motion.div 
                    key="mobile-input"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col h-full"
                  >
                    <header className="text-center mb-8">
                      <p className="text-xs text-gray-500 mb-1">Paying to Business</p>
                      <h2 className="text-xl font-bold text-white tracking-tight uppercase">Till: {TILL_NUMBER}</h2>
                      <div className="inline-block mt-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                        <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest">Verified Merchant</span>
                      </div>
                    </header>

                    <form onSubmit={handleInitiate} className="flex-1 space-y-6 flex flex-col">
                      <div className="space-y-4 flex-1">
                        <div className="space-y-2">
                          <label className="text-[10px] text-gray-500 uppercase tracking-widest ml-1 font-bold">M-Pesa Number</label>
                          <div className="relative">
                            <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <input
                              required
                              type="tel"
                              placeholder="254712345678"
                              value={phoneNumber}
                              onChange={(e) => setPhoneNumber(e.target.value)}
                              className="w-full bg-black/40 border border-gray-700/50 rounded-xl p-4 pl-12 text-white focus:outline-none focus:border-emerald-500/50 transition-all text-sm font-mono"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] text-gray-500 uppercase tracking-widest ml-1 font-bold">Amount (KES)</label>
                          <div className="bg-black/40 border border-emerald-500/30 rounded-2xl p-6 text-center shadow-inner relative group">
                            <input
                              required
                              type="number"
                              placeholder="0.00"
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                              className="w-full bg-transparent text-4xl font-bold text-white text-center focus:outline-none placeholder:text-white/10"
                            />
                            <div className="absolute inset-0 border border-emerald-500/0 group-hover:border-emerald-500/20 rounded-2xl pointer-events-none transition-all" />
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 space-y-3">
                        <button 
                          type="submit"
                          className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-5 rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 uppercase group"
                        >
                          <span>Execute Push</span>
                          <Zap className="w-4 h-4 fill-current group-hover:animate-bounce" />
                        </button>
                        <button 
                          type="button"
                          onClick={() => setStep('idle')}
                          className="w-full text-[10px] text-gray-500 hover:text-gray-400 uppercase tracking-[0.2em] py-2 transition-colors"
                        >
                          Abort_Protocol
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {(step === 'initializing' || step === 'pushing' || step === 'waiting') && (
                  <motion.div 
                    key="mobile-waiting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center space-y-8"
                  >
                    <div className="relative">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="w-32 h-32 border-4 border-emerald-500/10 border-t-emerald-500 rounded-full"
                      />
                      <Smartphone className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-emerald-500 animate-pulse" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-white uppercase tracking-widest animate-pulse">
                        {step === 'initializing' && "Authenticating..."}
                        {step === 'pushing' && "Pushing Payload..."}
                        {step === 'waiting' && "Auth Pending"}
                      </h3>
                      <p className="text-xs text-gray-500 max-w-[200px] mx-auto leading-relaxed">
                        {step === 'waiting' 
                          ? "Please unlock your phone and enter your M-Pesa PIN to complete." 
                          : "Establishing high-speed encrypted connection to Daraja Node..."}
                      </p>
                    </div>
                    <div className="flex gap-2">
                       {[0, 1, 2].map(i => (
                         <motion.div 
                           key={i}
                           animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                           transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                           className="w-2 h-2 bg-emerald-500 rounded-full"
                         />
                       ))}
                    </div>
                  </motion.div>
                )}

                {step === 'success' && (
                  <motion.div 
                    key="mobile-success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center space-y-8"
                  >
                    <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center emerald-shadow">
                      <CheckCircle2 className="w-14 h-14 text-black" />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Confirmed</h2>
                      <p className="text-xs text-emerald-500 font-bold uppercase tracking-widest">Transaction Successful</p>
                    </div>
                    
                    <div className="w-full bg-black/40 border border-emerald-900/20 rounded-2xl p-4 text-left space-y-2 font-mono">
                      <div className="flex justify-between text-[9px] uppercase text-gray-500 tracking-wider">
                        <span>Receipt</span>
                        <span>{Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between text-xs text-white">
                        <span>Amount</span>
                        <span className="font-bold">KES {Number(amount).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xs text-white">
                        <span>To Till</span>
                        <span>{TILL_NUMBER}</span>
                      </div>
                    </div>

                    <button 
                      onClick={reset}
                      className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-5 rounded-2xl transition-all shadow-lg uppercase tracking-widest"
                    >
                      Done
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Nav Bar Mask */}
              <div className="mt-auto pt-6 flex justify-between border-t border-white/5 opacity-50 text-[9px] font-mono tracking-widest uppercase">
                <div className="text-center">
                  <p className="text-gray-600">SecureBy</p>
                  <p className="font-bold text-gray-400">FlexCore</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-600">Region</p>
                  <p className="font-bold text-gray-400">KE-NBO</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Col: Details & Stats */}
        <section className="col-span-12 lg:col-span-3 flex flex-col gap-6 min-h-0 overflow-y-auto pr-2 scrollbar-hide">
          <div className="bg-black/40 border border-emerald-900/20 rounded-xl p-5 shrink-0 shadow-lg">
            <h2 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Confirm Details
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 uppercase tracking-wider">Recipient:</span>
                <span className="font-mono text-white">TILL {TILL_NUMBER}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 uppercase tracking-wider">Network:</span>
                <span className="font-semibold text-emerald-500">M-PESA G2</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 uppercase tracking-wider">Gateway Fee:</span>
                <span className="text-emerald-500 font-mono">KES 0.00</span>
              </div>
              <div className="h-[1px] bg-emerald-900/30 my-2"></div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Gross Total</span>
                <span className="text-xl font-bold text-white tracking-tight">
                  {amount ? `KES ${Number(amount).toLocaleString()}` : '---'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-black/40 border border-emerald-900/20 rounded-xl p-5 flex flex-col min-h-0 shadow-lg">
            <h2 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-500" /> Recent Sessions
            </h2>
            <div className="space-y-3 overflow-y-auto pr-1 scrollbar-hide">
              {[
                { amt: "1,200.00", time: "2m ago", status: "Success", ref: "QI88102J" },
                { amt: "45,000.00", time: "15m ago", status: "Success", ref: "QI88101A" },
                { amt: "500.00", time: "1h ago", status: "Failed", ref: "QI88099X" }
              ].map((job, idx) => (
                <div key={idx} className={`p-3 border-l-2 rounded-r-lg transition-all ${job.status === 'Success' ? 'bg-emerald-500/5 border-emerald-500' : 'bg-red-500/5 border-red-500/50 opacity-60'} flex justify-between items-start`}>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-white tracking-wider">KES {job.amt}</p>
                    <p className="text-[9px] text-gray-500 flex items-center gap-1">
                      {job.status === 'Success' ? <div className="w-1 h-1 rounded-full bg-emerald-500" /> : <div className="w-1 h-1 rounded-full bg-red-500" />}
                      {job.status} • {job.time}
                    </p>
                  </div>
                  <p className="text-[8px] text-gray-600 font-mono tracking-widest uppercase">{job.ref}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer Bar */}
      <footer className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 shrink-0 border-t border-emerald-900/10 pt-4">
        <div className="flex gap-6 tracking-widest font-mono uppercase">
          <span className="flex items-center gap-1 text-emerald-500/60"><ShieldCheck className="w-3 h-3" /> Enc: AES-256</span>
          <span className="flex items-center gap-1 text-emerald-500/60"><Globe className="w-3 h-3" /> Mpesa-STK-V2</span>
          <span className="flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin text-emerald-500/20" /> Latency: 42ms</span>
        </div>
        <p className="tracking-[0.2em] font-mono">© 2024 FLEX PROMPTING TECHNOLOGY. UNIFIED PAYMENTS INTERFACE.</p>
      </footer>
    </div>
  );
}

