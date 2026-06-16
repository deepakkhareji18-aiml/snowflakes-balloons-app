import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Snowflake as SnowflakeIcon, 
  Sparkles, 
  Clock, 
  Sliders, 
  Cpu, 
  Percent, 
  Play, 
  Terminal, 
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import { SnowflakeData, BalloonData, ActiveEffect, BALLOON_PALETTES } from './types';
import Snowflake from './components/Snowflake';
import Balloon from './components/Balloon';

export default function App() {
  const [activeEffect, setActiveEffect] = useState<ActiveEffect>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [snowflakes, setSnowflakes] = useState<SnowflakeData[]>([]);
  const [balloons, setBalloons] = useState<BalloonData[]>([]);

  // Simulation parameters (interactive sidebar controls)
  const [windVelocity, setWindVelocity] = useState<number>(3.5); // m/s
  const [humidity, setHumidity] = useState<number>(45); // %
  const [temperature, setTemperature] = useState<number>(22); // °C

  // Simulation interactive terminal logs
  const [logs, setLogs] = useState<{ id: string; timestamp: string; source: string; message: string; type: 'info' | 'success' | 'warn' | 'active' }[]>([
    { id: 'log-1', timestamp: '19:53:14', source: 'INIT', message: 'Environment initialized: 22°C / 1013hPa / Humidity 45%', type: 'info' },
    { id: 'log-2', timestamp: '19:53:15', source: 'READY', message: 'Server connected to render node: ASH-7.west_us', type: 'success' },
    { id: 'log-3', timestamp: '19:53:17', source: 'SYSTEM', message: 'User authenticated successfully. Waiting for particle trigger...', type: 'info' },
  ]);

  const addLog = (source: string, message: string, type: 'info' | 'success' | 'warn' | 'active' = 'info') => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs((prev) => [
      { id: `log-${Math.random().toString(36).substring(2, 9)}`, timestamp: timeStr, source, message, type },
      ...prev.slice(0, 40), // Keep up to 40 logs safely
    ]);
  };

  const clearLogs = () => {
    setLogs([
      { id: `log-${Date.now()}`, timestamp: new Date().toTimeString().split(' ')[0], source: 'SYSTEM', message: 'Simulation command line reset completed.', type: 'info' }
    ]);
  };

  // Soundless natural physics generation functions incorporating user settings
  const generateSnowflakes = (): SnowflakeData[] => {
    const list: SnowflakeData[] = [];
    const count = 45;
    for (let i = 0; i < count; i++) {
      // High wind velocity increases the horizontal sway amplitude (sway) and speeds up slightly
      const baseSway = 12 + Math.random() * 24;
      const windFactor = windVelocity / 3.5; // multiplier
      
      list.push({
        id: `sf-${i}-${Math.random().toString(36).substring(2, 7)}`,
        left: Math.random() * 100,
        size: 16 + Math.random() * 10, // 16px to 26px (~medium size)
        speed: Math.max(2.0, (3.2 + Math.random() * 1.6) / (0.8 + windVelocity * 0.05)), // adjusted speed based on wind
        sway: baseSway * windFactor, 
        delay: Math.random() * 1.5, // staggered entry delay
        opacity: 0.6 + Math.random() * 0.4,
      });
    }
    return list;
  };

  const generateBalloons = (): BalloonData[] => {
    const list: BalloonData[] = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      // Wind speed alters coordinates and sways of balloons during flight
      const baseSway = 15 + Math.random() * 25;
      const windFactor = windVelocity / 3.5;

      list.push({
        id: `bl-${i}-${Math.random().toString(36).substring(2, 7)}`,
        left: 4 + Math.random() * 92, // Keep safely within margins
        scale: 0.85 + Math.random() * 0.25, // varied scale around medium
        speed: Math.max(2.2, (3.8 + Math.random() * 1.4) / (0.9 + windVelocity * 0.03)), // speed altered slightly by wind
        colorIndex: Math.floor(Math.random() * BALLOON_PALETTES.length),
        sway: baseSway * windFactor,
        delay: Math.random() * 1.2, // staggered rises
        rotation: -8 + Math.random() * 16, // elegant natural tilt
      });
    }
    return list;
  };

  // High-precision countdown interval
  useEffect(() => {
    if (!activeEffect) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          addLog('SYSTEM', `${activeEffect === 'snowflakes' ? 'Cryo-Precipitation' : 'Buoyant Ascent'} simulation phase completed. Core returned to idle status.`, 'success');
          setActiveEffect(null);
          return 0;
        }
        return parseFloat((prev - 0.1).toFixed(1));
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeEffect]);

  const triggerEffect = (effect: 'snowflakes' | 'balloons') => {
    setActiveEffect(effect);
    setTimeLeft(5.0);

    if (effect === 'snowflakes') {
      addLog('EXEC', `Triggering Cryo-Precipitation layer [Wind: ${windVelocity}m/s, Humidity: ${humidity}%, Temp: ${temperature}°C]. 45 medium-scale snowflake structures generated.`, 'active');
      setSnowflakes(generateSnowflakes());
      setBalloons([]);
    } else {
      addLog('EXEC', `Triggering Buoyant Ascent layer [Wind: ${windVelocity}m/s, Humidity: ${humidity}%, Temp: ${temperature}°C]. 28 glossy medium balloon nodes deployed.`, 'active');
      setBalloons(generateBalloons());
      setSnowflakes([]);
    }
  };

  return (
    <div className="h-screen w-full bg-slate-50 flex flex-col font-sans text-slate-800 select-none overflow-hidden relative">
      {/* Background Grid Accent for modern structural depth */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none opacity-60" />

      {/* Primary Particle Animation Overlay Viewport */}
      <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
        <AnimatePresence>
          {activeEffect === 'snowflakes' && (
            <motion.div
              key="snowflakes-viewport"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full"
            >
              {snowflakes.map((sf) => (
                <Snowflake key={sf.id} data={sf} />
              ))}
            </motion.div>
          )}

          {activeEffect === 'balloons' && (
            <motion.div
              key="balloons-viewport"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full"
            >
              {balloons.map((b) => (
                <Balloon key={b.id} data={b} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Top Professional Navigation Bar */}
      <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-8 shrink-0 shadow-xs z-30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shadow-xs">
            <div className="w-4 h-4 border-2 border-white rounded-full" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">
            AeroSim <span className="font-normal text-slate-400 text-base">Pro</span>
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
          <span className="text-blue-600 border-b-2 border-blue-600 h-16 flex items-center px-1 font-semibold">Dashboard</span>
          <span className="hover:text-slate-950 transition-colors cursor-pointer hidden md:inline-block">Simulation Logs</span>
          <span className="hover:text-slate-950 transition-colors cursor-pointer hidden md:inline-block">Environment Presets</span>
          <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600 text-sm hover:border-slate-300 transition-all cursor-pointer">
            JD
          </div>
        </div>
      </nav>

      {/* Main Container Layout */}
      <div className="flex-1 flex overflow-hidden z-20">
        {/* Left Sidebar Controls (Configuration & Hardware) */}
        <aside className="w-72 border-r border-slate-200 bg-white p-6 flex flex-col gap-6 shrink-0 hidden lg:flex overflow-y-auto">
          {/* Section: Global Physics Parameters */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sliders className="h-4 w-4 text-slate-400" />
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Global Parameters</h3>
            </div>
            
            <div className="space-y-5">
              {/* Wind Speed Param */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-medium text-slate-600">Wind Velocity</label>
                  <span className="text-[11px] font-mono font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                    {windVelocity.toFixed(1)} m/s
                  </span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  step="0.5" 
                  value={windVelocity}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    setWindVelocity(val);
                    addLog('USER', `Adjusted simulation wind velocity to ${val} m/s`, 'info');
                  }}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>Calm (0.0)</span>
                  <span>Gale (10.0)</span>
                </div>
              </div>

              {/* Temperature Param */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-medium text-slate-600">Ambient Temperature</label>
                  <span className="text-[11px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                    {temperature}°C
                  </span>
                </div>
                <input 
                  type="range" 
                  min="-10" 
                  max="40" 
                  step="1" 
                  value={temperature}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setTemperature(val);
                    addLog('USER', `Adjusted ambient temperature to ${val}°C`, 'info');
                  }}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>Freezing (-10°)</span>
                  <span>Tropical (40°)</span>
                </div>
              </div>

              {/* Humidity Param */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-medium text-slate-600">Relative Humidity</label>
                  <span className="text-[11px] font-mono font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                    {humidity}%
                  </span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="100" 
                  step="5" 
                  value={humidity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setHumidity(val);
                    addLog('USER', `Adjusted simulator relative humidity level to ${val}%`, 'info');
                  }}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>Arid (5%)</span>
                  <span>Saturated (100%)</span>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Section: Hardware Status Indicators */}
          <div className="mt-2">
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="h-4 w-4 text-slate-400" />
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Hardware Status</h3>
            </div>
            
            <div className="space-y-2.5">
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-slate-700">GPU Renderer</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider font-mono bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded">
                  Active
                </span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold text-slate-700">Emitter Node</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider font-mono bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded">
                  Ready
                </span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex items-center gap-2 font-medium">
                  <Percent className="h-3.5 w-3.5 text-slate-400" />
                  <span className="text-xs text-slate-700">Server Latency</span>
                </div>
                <span className="text-[10px] font-bold font-mono text-slate-500">
                  0.4 ms
                </span>
              </div>
            </div>
          </div>

          {/* Active Preset Metadata card info (only visible when a simulation is busy running) */}
          {activeEffect && (
            <div className="mt-auto bg-slate-900 text-slate-100 rounded-xl p-4 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 text-blue-400 font-mono text-[10px] uppercase font-bold tracking-wider mb-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                <span>Sim Engine On</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                Atmosphere Core is running {activeEffect === 'snowflakes' ? 'Cryo-Precipitation' : 'Buoyant Floatation'} simulation algorithms.
              </p>
              <div className="flex justify-between items-center border-t border-slate-800 pt-2.5">
                <span className="text-[10px] text-slate-500 font-mono">TIMER STATE</span>
                <span className="text-sm font-bold font-mono text-white bg-slate-800 px-2 py-0.5 rounded">
                  {timeLeft.toFixed(1)}s
                </span>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content Workspace */}
        <main className="flex-1 flex flex-col p-6 md:p-8 gap-6 overflow-hidden bg-slate-100">
          {/* Workspace Title Header and Real-time Metric Banner */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 shrink-0">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Simulation Controller</h1>
              <p className="text-slate-500 mt-1 text-sm md:text-base">Execute atmospheric particle simulations for testing and visual reference.</p>
            </div>
            
            {/* Simulation diagnostics widget */}
            <div className="bg-white px-5 py-3 rounded-xl border border-slate-200/80 flex items-center gap-5 shadow-xs shrink-0 self-start md:self-auto">
              <div className="text-center font-semibold">
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Engine Latency</div>
                <div className="text-base font-mono font-bold text-blue-600 mt-0.5">
                  {activeEffect ? '1.8ms' : '0.4ms'}
                </div>
              </div>
              <div className="h-8 border-r border-slate-200" />
              <div className="text-center font-semibold">
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Core FPS</div>
                <div className="text-base font-mono font-bold text-blue-600 mt-0.5">120</div>
              </div>
              <div className="h-8 border-r border-slate-200" />
              <div className="text-center font-semibold">
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Status</div>
                <div className={`text-xs font-mono font-bold uppercase tracking-wide px-2 py-0.5 rounded mt-0.5 ${
                  activeEffect ? 'bg-emerald-50 text-emerald-700 animate-pulse' : 'bg-slate-100 text-slate-500'
                }`}>
                  {activeEffect ? 'Active' : 'Ready'}
                </div>
              </div>
            </div>
          </div>

          {/* Dual Action Simulation Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 shrink-0">
            {/* SNOWFLAKE ACTION CARD */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col items-center group transition-all hover:shadow-md hover:border-slate-300">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4 transition-colors group-hover:bg-blue-100/70">
                <SnowflakeIcon className={`w-10 h-10 text-blue-600 ${activeEffect === 'snowflakes' ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-2">Cryo-Precipitation</h2>
              <p className="text-slate-500 text-sm text-center mb-6 px-4 leading-relaxed">
                Triggers a 5-second medium-density snowflake descent across the primary viewport using randomized sway equations and gravity constraints.
              </p>
              <button
                id="btn-snowflakes"
                onClick={() => triggerEffect('snowflakes')}
                disabled={activeEffect !== null}
                className={`w-full py-4 rounded-lg font-bold text-lg shadow-md transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeEffect === 'snowflakes'
                    ? 'bg-blue-600 text-white cursor-not-allowed shadow-none'
                    : activeEffect === 'balloons'
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-slate-900 text-white hover:bg-slate-800 active:bg-black hover:translate-y-[-1px]'
                }`}
              >
                {activeEffect === 'snowflakes' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Simulating ({timeLeft.toFixed(1)}s)
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 fill-current" />
                    Snowflakes
                  </>
                )}
              </button>
            </div>

            {/* BALLOON ACTION CARD */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col items-center group transition-all hover:shadow-md hover:border-slate-300">
              <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mb-4 transition-colors group-hover:bg-rose-100/70">
                {/* Simulated Floating Balloon Aesthetic SVG */}
                <svg className="w-10 h-10 text-rose-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-2">Buoyant Ascent</h2>
              <p className="text-slate-500 text-sm text-center mb-6 px-4 leading-relaxed">
                Triggers a 5-second medium-size balloon lift-off from base coordinates to zenith, varying in color, rotation, and dynamic vertical speed.
              </p>
              <button
                id="btn-balloons"
                onClick={() => triggerEffect('balloons')}
                disabled={activeEffect !== null}
                className={`w-full py-4 rounded-lg font-bold text-lg shadow-md transition-all duration-300 flex items-center justify-center gap-2 ${
                  activeEffect === 'balloons'
                    ? 'bg-rose-600 text-white cursor-not-allowed shadow-none'
                    : activeEffect === 'snowflakes'
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-slate-900 text-white hover:bg-slate-800 active:bg-black hover:translate-y-[-1px]'
                }`}
              >
                {activeEffect === 'balloons' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Rising ({timeLeft.toFixed(1)}s)
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 fill-current" />
                    Balloons
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Activity Logs Feed Console (Dynamically Driven Command Line Terminal) */}
          <div className="bg-white border border-slate-200 rounded-xl flex-1 flex flex-col min-h-0 overflow-hidden shadow-xs">
            <div className="px-5 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-slate-400" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Recent Commands</span>
              </div>
              <button 
                onClick={clearLogs}
                className="text-[10px] text-blue-500 hover:text-blue-700 font-bold tracking-wider flex items-center gap-1 hover:underline transition-colors shrink-0"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                CLEAR LOGS
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto font-mono text-[11px] p-4 space-y-2.5 bg-slate-950 text-slate-300">
              <AnimatePresence initial={false}>
                {logs.map((log) => (
                  <motion.div 
                    key={log.id} 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-start gap-4"
                  >
                    <span className="text-slate-500 select-none">[{log.timestamp}]</span>
                    
                    <span className={`font-bold select-none min-w-[56px] text-left ${
                      log.type === 'success' ? 'text-emerald-400' :
                      log.type === 'active' ? 'text-amber-400 animate-pulse' :
                      log.type === 'warn' ? 'text-rose-400' : 'text-blue-400'
                    }`}>
                      {log.source}
                    </span>
                    
                    <span className={`text-[11px] break-all ${log.type === 'active' ? 'text-amber-100' : 'text-slate-300'}`}>
                      {log.message}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>

      {/* Decorative Signature Footer */}
      <footer className="h-10 bg-white border-t border-slate-250 flex items-center justify-between px-6 md:px-8 text-[10px] font-mono tracking-wider text-slate-400 shrink-0 z-30 bg-white/70 backdrop-blur-xs">
        <span>ATMOSPHERE CONTROLLER // SECURE DESKTOP SHELL</span>
        <span>COPYRIGHT © 2026 ALL RIGHTS RESERVED - AEROSIM PRO CORP</span>
      </footer>
    </div>
  );
}
