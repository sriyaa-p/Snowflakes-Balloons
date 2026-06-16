import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Snowflake, Sparkles, RefreshCw, Layers, Clock, Settings, Eye, HelpCircle } from 'lucide-react';
import { ActiveEffect, EffectParticle } from './types';
import SnowEffect from './components/SnowEffect';
import BalloonEffect from './components/BalloonEffect';

export default function App() {
  // State for the currently running effect
  const [activeEffect, setActiveEffect] = useState<ActiveEffect>('none');
  const [particles, setParticles] = useState<EffectParticle[]>([]);
  
  // High-fidelity countdown timer (5.0s downward to 0.0s)
  const [timeLeft, setTimeLeft] = useState<number>(0);
  
  // Selected ambient master background (defaults to midnight dark for maximum immersion)
  const [canvasTheme, setCanvasTheme] = useState<'midnight' | 'dark' | 'light'>('midnight');
  
  // Persistent metrics/statistics stored in localStorage
  const [totalSnowflakes, setTotalSnowflakes] = useState<number>(0);
  const [totalBalloons, setTotalBalloons] = useState<number>(0);
  const [simulationLogs, setSimulationLogs] = useState<{ id: string; type: string; timestamp: string; count: number }[]>([]);

  // Refs to handle precise interval and timeout clearing
  const effectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize persistent states on first mount
  useEffect(() => {
    const savedSnow = localStorage.getItem('fx_total_snowflakes');
    const savedBalloons = localStorage.getItem('fx_total_balloons');
    const savedLogs = localStorage.getItem('fx_simulation_logs');
    
    if (savedSnow) setTotalSnowflakes(parseInt(savedSnow, 10));
    if (savedBalloons) setTotalBalloons(parseInt(savedBalloons, 10));
    if (savedLogs) {
      try {
        setSimulationLogs(JSON.parse(savedLogs));
      } catch (e) {
        console.error("Error reading saved logs", e);
      }
    }
  }, []);

  // Helper to append action to logs
  const logSimulation = (type: 'Snowflakes' | 'Balloons', count: number) => {
    const newLog = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      count
    };
    const updated = [newLog, ...simulationLogs].slice(0, 4); // Keep last 4 simulations for ledger list
    setSimulationLogs(updated);
    localStorage.setItem('fx_simulation_logs', JSON.stringify(updated));
  };

  // Helper to clear existing runtimes cleanly
  const clearActiveTimers = () => {
    if (effectTimeoutRef.current) {
      clearTimeout(effectTimeoutRef.current);
      effectTimeoutRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  };

  // Snowflake generator
  const triggerSnowflakes = () => {
    clearActiveTimers();
    
    const count = 48; // Beautiful medium density
    const newParticles: EffectParticle[] = [];
    
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: `snow-${Date.now()}-${i}`,
        x: Math.random() * 96 + 2, // 2% to 98% range
        size: Math.random() * 8 + 18, // 18px to 26px (medium size)
        delay: Math.random() * 1.5, // staggered entry
        duration: Math.random() * 1.2 + 2.5, // falling duration
        sway: Math.random() * 8 + 4, // Horizontal sway
        rotation: Math.random() * 1.2 + 0.3,
      });
    }

    setParticles(newParticles);
    setActiveEffect('snowflakes');
    setTimeLeft(5.0);

    // Save statistics & log
    const updatedSnowTotal = totalSnowflakes + count;
    setTotalSnowflakes(updatedSnowTotal);
    localStorage.setItem('fx_total_snowflakes', updatedSnowTotal.toString());
    logSimulation('Snowflakes', count);

    // Start 5.0 seconds countdown ticking down every 100ms
    const startMs = Date.now();
    countdownIntervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startMs) / 1000;
      const remaining = Math.max(0, 5.0 - elapsed);
      setTimeLeft(parseFloat(remaining.toFixed(1)));
    }, 100);

    // End simulation strictly at 5000ms
    effectTimeoutRef.current = setTimeout(() => {
      setActiveEffect('none');
      setParticles([]);
      setTimeLeft(0);
      clearActiveTimers();
    }, 5000);
  };

  // Balloon generator
  const triggerBalloons = () => {
    clearActiveTimers();

    const count = 24; // Medium balloons (beautiful balance)
    const colors = [
      '#3b82f6', // Indigo Royal Blue
      '#0ea5e9', // Slate Sky Blue
      '#10b981', // Forest Emerald
      '#ef4444', // Crimson Burgundy
      '#f59e0b', // Classic Amber
      '#8b5cf6', // Deep Amethyst Slate
      '#ec4899', // Warm Editorial Rose
      '#4b5563', // Charcoal Gray
    ];
    
    const newParticles: EffectParticle[] = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: `balloon-${Date.now()}-${i}`,
        x: Math.random() * 90 + 5,
        size: Math.random() * 8 + 36, // 36px to 44px (medium size)
        delay: Math.random() * 1.2,
        duration: Math.random() * 1.2 + 2.6,
        sway: Math.random() * 6 + 3,
        rotation: Math.random() * 0.8 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    setParticles(newParticles);
    setActiveEffect('balloons');
    setTimeLeft(5.0);

    // Save statistics & log
    const updatedBalloonTotal = totalBalloons + count;
    setTotalBalloons(updatedBalloonTotal);
    localStorage.setItem('fx_total_balloons', updatedBalloonTotal.toString());
    logSimulation('Balloons', count);

    // Start 5.0 seconds countdown ticking down every 100ms
    const startMs = Date.now();
    countdownIntervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startMs) / 1000;
      const remaining = Math.max(0, 5.0 - elapsed);
      setTimeLeft(parseFloat(remaining.toFixed(1)));
    }, 100);

    // End simulation strictly at 5000ms
    effectTimeoutRef.current = setTimeout(() => {
      setActiveEffect('none');
      setParticles([]);
      setTimeLeft(0);
      clearActiveTimers();
    }, 5000);
  };

  // Force reset current canvas state
  const handleReset = () => {
    clearActiveTimers();
    setActiveEffect('none');
    setParticles([]);
    setTimeLeft(0);
  };

  // Erase all local metric storage
  const handleClearMetrics = () => {
    localStorage.removeItem('fx_total_snowflakes');
    localStorage.removeItem('fx_total_balloons');
    localStorage.removeItem('fx_simulation_logs');
    setTotalSnowflakes(0);
    setTotalBalloons(0);
    setSimulationLogs([]);
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-700 relative overflow-hidden flex flex-col justify-between select-none ${
      canvasTheme === 'midnight' ? 'bg-slate-950 text-slate-100' : canvasTheme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`} id="main-root">
      
      {/* Decorative Blur Background Circles from design spec */}
      <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" id="decorative-blur-top"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" id="decorative-blur-bottom"></div>
      
      {/* Ambient Grid Overlays */}
      <div className="absolute inset-0 pointer-events-none opacity-20 select-none animate-pulse" style={{ 
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', 
        backgroundSize: '32px 32px',
        animationDuration: '10s'
      }} id="atmospheric-grid" />

      {/* Particle Effect Overlay Engines */}
      <AnimatePresence mode="wait">
        {activeEffect === 'snowflakes' && (
          <SnowEffect key="snowflakes-fx" particles={particles} />
        )}
        {activeEffect === 'balloons' && (
          <BalloonEffect key="balloons-fx" particles={particles} />
        )}
      </AnimatePresence>

      {/* IMMERSIVE HEADER: Exactly matches spacing, branding logo and tracking layout */}
      <header className={`h-24 border-b flex items-center justify-between px-6 sm:px-16 z-20 backdrop-blur-xl transition-colors duration-300 ${
        canvasTheme === 'light' ? 'bg-white/70 border-slate-200/80' : 'bg-slate-950/40 border-white/5'
      }`} id="site-header">
        
        <div className="flex items-center gap-4">
          {/* Logo element from Design Template: rotated-45 custom border */}
          <div className="w-10 h-10 border border-blue-500/80 flex items-center justify-center rotate-45 group transition-all duration-300 hover:border-blue-400">
            <div className="-rotate-45 font-black text-blue-500 text-sm tracking-wide">A</div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-light tracking-[0.3em] uppercase">Atmospherics</span>
            <span className="text-[9px] text-slate-500 tracking-[0.45em] uppercase -mt-1">Environmental Control Systems</span>
          </div>
        </div>

        {/* Backdrop Selection UI and Terminal ID components (Responsive) */}
        <div className="flex items-center gap-6 sm:gap-10">
          
          {/* Quick Backdrop state toggles */}
          <div className="hidden md:flex items-center gap-1 bg-white/5 border border-white/5 p-1 rounded-lg" id="backing-selection">
            <button
              id="theme-midnight-btn"
              onClick={() => setCanvasTheme('midnight')}
              className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-mono rounded font-medium transition-all cursor-pointer ${
                canvasTheme === 'midnight' 
                  ? 'bg-blue-600/20 text-blue-400 font-semibold border border-blue-500/20' 
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Midnight
            </button>
            <button
              id="theme-dark-btn"
              onClick={() => setCanvasTheme('dark')}
              className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-mono rounded font-medium transition-all cursor-pointer ${
                canvasTheme === 'dark' 
                  ? 'bg-blue-600/20 text-blue-400 font-semibold border border-blue-500/20' 
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Dusk
            </button>
            <button
              id="theme-light-btn"
              onClick={() => setCanvasTheme('light')}
              className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-mono rounded font-medium transition-all cursor-pointer ${
                canvasTheme === 'light' 
                  ? 'bg-slate-300 text-slate-800 font-semibold border border-slate-300/40' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Daylight
            </button>
          </div>

          <div className="flex gap-6 text-[11px] font-bold tracking-widest text-slate-400">
            <div className="flex flex-col items-end">
              <span className={canvasTheme === 'light' ? 'text-slate-900' : 'text-white'}>
                {activeEffect !== 'none' ? 'RENDERING' : 'OPERATIONAL'}
              </span>
              <span className="opacity-45 text-[9px]">SYSTEM STATUS</span>
            </div>
            <div className={`w-[1px] h-8 ${canvasTheme === 'light' ? 'bg-slate-300' : 'bg-white/10'}`}></div>
            <div className="flex flex-col items-end">
              <span className={canvasTheme === 'light' ? 'text-slate-800' : 'text-white'}>NODE-442</span>
              <span className="opacity-45 text-[9px]">TERMINAL ID</span>
            </div>
          </div>
        </div>

      </header>

      {/* MAIN LAYOUT ENGINE: Preserves central layout with responsive visual sequencing columns */}
      <main className="flex-1 max-w-7xl w-full mx-auto flex flex-col items-center justify-center z-10 px-6 sm:px-16 py-10 relative" id="main-content">
        
        {/* Central Display Header with thin stylized divider */}
        <div className="text-center mb-10 max-w-2xl" id="display-headline">
          <h1 className="text-5xl sm:text-6xl font-extralight tracking-tighter mb-4">
            {activeEffect === 'snowflakes' ? (
              <span className="text-blue-400 transition-colors">Crystalline Descent</span>
            ) : activeEffect === 'balloons' ? (
              <span className="text-indigo-400 transition-colors">Buoyancy Ascendancy</span>
            ) : (
              <span>Visual Sequencer</span>
            )}
          </h1>
          <div className="h-[1.5px] w-32 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mb-6"></div>
          <p className="text-slate-400 text-sm tracking-wide leading-relaxed">
            Command the environmental overlay parameters. Selecting an emission type below will initiate a synchronized 5.0-second kinetic rendering event across the primary display matrix.
          </p>
        </div>

        {/* 2-Column Buttons Grid styled as high-luxury immersive trigger modules from Design spec */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl" id="emitter-modules">
          
          {/* EMITTER PANEL 1: Snowflakes */}
          <div 
            onClick={triggerSnowflakes}
            id="snowflake-trigger-card"
            className={`group relative rounded-2xl p-1 transition-all duration-500 hover:scale-[1.01] cursor-pointer ${
              activeEffect === 'snowflakes'
                ? 'bg-blue-500/20 border-blue-400 border'
                : 'bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-white/[0.08]'
            }`}
          >
            <div className="p-10 h-full flex flex-col items-center text-center">
              
              {/* Spinning active ring on hover */}
              <div className="mb-6 relative">
                <div className={`w-20 h-20 rounded-full border flex items-center justify-center group-hover:scale-115 transition-transform duration-500 ${
                  activeEffect === 'snowflakes' ? 'border-blue-400 bg-blue-500/10' : 'border-blue-500/30'
                }`}>
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5" className={activeEffect === 'snowflakes' ? 'animate-spin' : ''} style={{ animationDuration: '10s' }}>
                    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93"/>
                  </svg>
                </div>
                {/* Glowing status bulb */}
                <div className={`absolute -top-1 -right-1 w-3.5 h-3.5 bg-blue-500 rounded-full blur-[4px] transition-opacity duration-300 ${
                  activeEffect === 'snowflakes' ? 'opacity-100 scale-110' : 'opacity-0 group-hover:opacity-100'
                }`} />
              </div>

              <span className="text-[10px] font-bold text-blue-500 tracking-[0.3em] uppercase mb-3">Thermal Event</span>
              <h2 className="text-3xl font-light mb-3">Snowflakes</h2>
              <p className="text-slate-500 text-xs leading-relaxed max-w-[240px]">
                Generate medium-density crystalline particles with gentle gravity-based descent vectors.
              </p>

              {/* Status activator button label */}
              <div className={`mt-8 py-2.5 px-6 border rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all ${
                activeEffect === 'snowflakes'
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-white/10 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white'
              }`}>
                {activeEffect === 'snowflakes' ? 'Rendering Sequence...' : 'Trigger Sequence'}
              </div>
            </div>
          </div>

          {/* EMITTER PANEL 2: Balloons */}
          <div 
            onClick={triggerBalloons}
            id="balloon-trigger-card"
            className={`group relative rounded-2xl p-1 transition-all duration-500 hover:scale-[1.01] cursor-pointer ${
              activeEffect === 'balloons'
                ? 'bg-indigo-500/20 border-indigo-400 border'
                : 'bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:bg-white/[0.08]'
            }`}
          >
            <div className="p-10 h-full flex flex-col items-center text-center">
              
              <div className="mb-6 relative">
                <div className={`w-20 h-20 rounded-full border flex items-center justify-center group-hover:scale-115 transition-transform duration-500 ${
                  activeEffect === 'balloons' ? 'border-indigo-400 bg-indigo-500/10' : 'border-indigo-500/30'
                }`}>
                  {/* Buoyancy Icon matching style sheet */}
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.5">
                    <circle cx="12" cy="8" r="5" className={activeEffect === 'balloons' ? 'animate-bounce' : ''}/>
                    <path d="M12 13v9" strokeDasharray={activeEffect === 'balloons' ? '2 2' : 'none'} />
                  </svg>
                </div>
                <div className={`absolute -top-1 -right-1 w-3.5 h-3.5 bg-indigo-500 rounded-full blur-[4px] transition-opacity duration-300 ${
                  activeEffect === 'balloons' ? 'opacity-100 scale-110' : 'opacity-0 group-hover:opacity-100'
                }`} />
              </div>

              <span className="text-[10px] font-bold text-indigo-500 tracking-[0.3em] uppercase mb-3">Buoyancy Event</span>
              <h2 className="text-3xl font-light mb-3">Balloons</h2>
              <p className="text-slate-500 text-xs leading-relaxed max-w-[240px]">
                Deploy medium-volume buoyant helium spheres with upward aerodynamic lift trajectories.
              </p>

              <div className={`mt-8 py-2.5 px-6 border rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all ${
                activeEffect === 'balloons'
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'border-white/10 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white'
              }`}>
                {activeEffect === 'balloons' ? 'Rendering Sequence...' : 'Trigger Sequence'}
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic Telemetry panel block */}
        <AnimatePresence>
          {activeEffect !== 'none' && (
            <motion.div
              key="interactive-telemetry"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="mt-8 w-full max-w-4xl"
              id="active-timer-display"
            >
              <div className="bg-slate-900/90 border border-white/10 backdrop-blur-md p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-slate-300 animate-spin" style={{ animationDuration: '8s' }} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider font-mono">
                      Event Timer Active: {timeLeft.toFixed(1)}s Remaining
                    </h4>
                    <p className="text-[10px] text-slate-500">
                      Synchronized particle calculations ongoing inside display overlay
                    </p>
                  </div>
                </div>

                {/* Micro Countdown progress scroll line */}
                <div className="flex-1 mx-4 w-full bg-slate-800/85 h-2 rounded-full overflow-hidden relative">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-indigo-500"
                    initial={{ width: '100%' }}
                    animate={{ width: `${(timeLeft / 5.0) * 100}%` }}
                    transition={{ ease: 'linear', duration: 0.1 }}
                  />
                </div>

                <button
                  id="interrupt-sequencer-action"
                  onClick={handleReset}
                  className="px-4 py-2 bg-red-950/20 hover:bg-red-950/50 border border-red-500/30 text-red-400 rounded text-[10px] uppercase font-bold tracking-widest cursor-pointer transition-all"
                >
                  Terminate Render
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PERSISTENT HISTORICAL LEDGER / STATISTICS HUD */}
        <div className="mt-12 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/5 pt-8" id="hud-dashboard-section">
          
          {/* LEDGER CARD A: Lifetime Counts */}
          <div className="bg-white/2 border border-white/5 rounded-xl p-6" id="lifetime-ledger-panel">
            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
              <span className="text-[10px] font-bold text-slate-400 tracking-[0.15em] uppercase font-mono">
                Simulation Analytics
              </span>
              <button 
                id="clear-metrics-btn"
                onClick={handleClearMetrics} 
                className="text-[9px] uppercase tracking-wider text-slate-500 hover:text-red-400 font-mono transition-colors cursor-pointer"
              >
                Clear Ledger
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/[0.02] border border-white/5 p-4 rounded-lg">
                <span className="text-[9px] uppercase font-mono text-slate-500 block mb-1">Total Snowflakes</span>
                <span className="text-2xl font-light font-display text-blue-400">{totalSnowflakes}</span>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-4 rounded-lg">
                <span className="text-[9px] uppercase font-mono text-slate-500 block mb-1">Total Balloons</span>
                <span className="text-2xl font-light font-display text-indigo-400">{totalBalloons}</span>
              </div>
            </div>
          </div>

          {/* LEDGER CARD B: Recent Simulation Ledger History */}
          <div className="bg-white/2 border border-white/5 rounded-xl p-6" id="historic-logs-panel">
            <span className="text-[10px] font-bold text-slate-400 tracking-[0.15em] uppercase font-mono block mb-4 border-b border-white/5 pb-2">
              Emission Journal
            </span>

            <div className="flex flex-col gap-2">
              {simulationLogs.length === 0 ? (
                <div className="text-[11px] text-slate-500 text-center py-4 italic border border-dashed border-white/5 rounded-lg">
                  No active logs recorded. Deploy system triggers.
                </div>
              ) : (
                simulationLogs.map((log) => (
                  <div 
                    key={log.id} 
                    className="flex items-center justify-between p-2.5 rounded bg-white/[0.01] border border-white-[0.03] text-[11px]"
                    id={`log-item-${log.id}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        log.type === 'Snowflakes' ? 'bg-blue-500' : 'bg-indigo-500'
                      }`} />
                      <span className="text-slate-300 font-medium">{log.type} Sequence</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 font-mono text-[9px]">
                      <span>{log.count} emissions</span>
                      <span>{log.timestamp}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Visual advice element advising dark/midnight models */}
        <div className="mt-8 bg-slate-900/10 border border-white/5 rounded-lg p-3 max-w-xl text-center" id="backdrop-hint">
          <p className="text-[11px] text-slate-500 leading-relaxed leading-normal">
            <strong>Simulation Note:</strong> Light-colored flake elements show optimal contrast against <strong>Midnight</strong> or <strong>Dusk</strong> backdrops. Use selector switches in the header to modify room luminescence dynamically.
          </p>
        </div>

      </main>

      {/* IMMERSIVE FOOTER: Exactly matches column options and Core operational indicator */}
      <footer className="h-20 border-t border-white/5 bg-slate-950/60 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between px-6 sm:px-16 z-20 gap-4" id="site-footer">
        
        <div className="flex gap-6 sm:gap-12 text-[9px] tracking-[0.2em] text-slate-500 font-bold uppercase font-mono">
          <span>Engine: v8.2.1</span>
          <span>Matrix: 1024x768</span>
          <span>Active Overlays: {activeEffect !== 'none' ? 1 : 0}</span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              activeEffect !== 'none' 
                ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)] animate-pulse' 
                : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
            }`} />
            <span className="text-[9px] font-bold tracking-[0.2em] text-slate-400 uppercase font-mono">
              {activeEffect !== 'none' ? 'Processing Particle Math' : 'Core Ready'}
            </span>
          </div>

          <button 
            id="abort-runtime-btn"
            onClick={handleReset}
            className="text-[9px] font-bold tracking-[0.2em] text-white/50 hover:text-white uppercase transition-colors px-4 py-2 border border-white/5 rounded bg-white/5 cursor-pointer"
          >
            Abort All
          </button>
        </div>

      </footer>
    </div>
  );
}
