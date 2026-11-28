import React, { useState, useEffect, useRef } from 'react';
import {
  Layers,
  Wind,
  Waves,
  Compass,
  Radio,
  Eye,
  Thermometer,
  CloudRain,
  Activity,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Info,
  ChevronRight,
  ShieldAlert,
  Sliders,
  MapPin
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';

interface ArgoFloat {
  id: string;
  name: string;
  lat: number;
  lng: number;
  region: 'Bay of Bengal' | 'Arabian Sea' | 'Equatorial Indian Ocean';
  sst: number;
  salinity: number;
  battery: number;
  cycle: number;
  lastTransmission: string;
  depthProfile: { depth: number; temp: number; salinity: number; oxygen: number }[];
}

const ARGO_FLOATS: ArgoFloat[] = [
  {
    id: 'IN-ARGO-290184',
    name: 'INCOIS Apex Float #184',
    lat: 14.8,
    lng: 87.4,
    region: 'Bay of Bengal',
    sst: 29.4,
    salinity: 33.8,
    battery: 94,
    cycle: 142,
    lastTransmission: '12 mins ago (Iridium 9603)',
    depthProfile: [
      { depth: 0, temp: 29.4, salinity: 33.8, oxygen: 4.8 },
      { depth: 50, temp: 28.6, salinity: 34.2, oxygen: 4.5 },
      { depth: 100, temp: 25.1, salinity: 34.7, oxygen: 3.1 },
      { depth: 200, temp: 18.3, salinity: 35.0, oxygen: 1.2 },
      { depth: 500, temp: 11.2, salinity: 35.2, oxygen: 0.8 },
      { depth: 1000, temp: 7.4, salinity: 35.1, oxygen: 1.4 },
      { depth: 1500, temp: 4.6, salinity: 34.9, oxygen: 2.1 },
      { depth: 2000, temp: 2.8, salinity: 34.8, oxygen: 2.8 },
    ],
  },
  {
    id: 'IN-ARGO-290192',
    name: 'INCOIS Navis Float #192',
    lat: 16.5,
    lng: 68.2,
    region: 'Arabian Sea',
    sst: 28.8,
    salinity: 36.4,
    battery: 88,
    cycle: 98,
    lastTransmission: '38 mins ago (INSAT Telemetry)',
    depthProfile: [
      { depth: 0, temp: 28.8, salinity: 36.4, oxygen: 4.6 },
      { depth: 50, temp: 27.9, salinity: 36.5, oxygen: 4.3 },
      { depth: 100, temp: 24.2, salinity: 36.2, oxygen: 2.4 },
      { depth: 200, temp: 17.5, salinity: 35.8, oxygen: 0.6 },
      { depth: 500, temp: 10.8, salinity: 35.4, oxygen: 0.5 },
      { depth: 1000, temp: 6.9, salinity: 35.0, oxygen: 1.1 },
      { depth: 1500, temp: 4.2, salinity: 34.9, oxygen: 1.9 },
      { depth: 2000, temp: 2.5, salinity: 34.7, oxygen: 2.6 },
    ],
  },
  {
    id: 'IN-ARGO-290204',
    name: 'INCOIS Deep Ninja #204',
    lat: 5.2,
    lng: 80.5,
    region: 'Equatorial Indian Ocean',
    sst: 30.1,
    salinity: 34.5,
    battery: 97,
    cycle: 46,
    lastTransmission: '4 mins ago (Iridium SBD)',
    depthProfile: [
      { depth: 0, temp: 30.1, salinity: 34.5, oxygen: 4.9 },
      { depth: 50, temp: 29.2, salinity: 34.6, oxygen: 4.7 },
      { depth: 100, temp: 26.8, salinity: 34.9, oxygen: 3.8 },
      { depth: 200, temp: 19.4, salinity: 35.2, oxygen: 1.8 },
      { depth: 500, temp: 12.1, salinity: 35.1, oxygen: 1.2 },
      { depth: 1000, temp: 8.0, salinity: 35.0, oxygen: 1.6 },
      { depth: 1500, temp: 5.1, salinity: 34.8, oxygen: 2.3 },
      { depth: 2000, temp: 3.1, salinity: 34.7, oxygen: 3.0 },
    ],
  },
  {
    id: 'IN-ARGO-290218',
    name: 'INCOIS BGC Float #218 (Biogeochemical)',
    lat: 19.2,
    lng: 88.6,
    region: 'Bay of Bengal',
    sst: 29.8,
    salinity: 32.9,
    battery: 82,
    cycle: 165,
    lastTransmission: '1 hour ago (Iridium)',
    depthProfile: [
      { depth: 0, temp: 29.8, salinity: 32.9, oxygen: 5.1 },
      { depth: 50, temp: 28.7, salinity: 33.6, oxygen: 4.4 },
      { depth: 100, temp: 24.5, salinity: 34.5, oxygen: 2.8 },
      { depth: 200, temp: 16.9, salinity: 35.1, oxygen: 0.9 },
      { depth: 500, temp: 10.4, salinity: 35.2, oxygen: 0.7 },
      { depth: 1000, temp: 6.8, salinity: 35.0, oxygen: 1.3 },
      { depth: 1500, temp: 4.1, salinity: 34.8, oxygen: 2.0 },
      { depth: 2000, temp: 2.4, salinity: 34.7, oxygen: 2.7 },
    ],
  },
];

interface CycloneTrack {
  name: string;
  category: string;
  basin: string;
  maxWindKmph: number;
  minPressureHpa: number;
  status: 'Active Simulation' | 'Historical Case' | 'Forecast Cone';
  points: { lat: number; lng: number; day: string; windSpeed: number; pressure: number }[];
}

const CYCLONE_DATA: CycloneTrack[] = [
  {
    name: 'Simulated Cyclone VAYU-26',
    category: 'Very Severe Cyclonic Storm (VSCS)',
    basin: 'Bay of Bengal',
    maxWindKmph: 155,
    minPressureHpa: 968,
    status: 'Active Simulation',
    points: [
      { lat: 9.5, lng: 90.0, day: 'Day -3 (Genesis)', windSpeed: 55, pressure: 1002 },
      { lat: 11.8, lng: 88.4, day: 'Day -2 (Deep Depr.)', windSpeed: 75, pressure: 994 },
      { lat: 14.2, lng: 86.8, day: 'Day -1 (Cyclonic Stm)', windSpeed: 110, pressure: 982 },
      { lat: 16.9, lng: 85.5, day: 'Day 0 (VSCS Peak)', windSpeed: 155, pressure: 968 },
      { lat: 19.4, lng: 85.2, day: 'Day +1 (Landfall Puri)', windSpeed: 130, pressure: 978 },
      { lat: 21.8, lng: 86.4, day: 'Day +2 (Dissipation)', windSpeed: 60, pressure: 998 },
    ],
  },
  {
    name: 'Cyclone BIPARJOY (Reference Track)',
    category: 'Extremely Severe Cyclonic Storm',
    basin: 'Arabian Sea',
    maxWindKmph: 175,
    minPressureHpa: 954,
    status: 'Historical Case',
    points: [
      { lat: 12.0, lng: 66.0, day: '06 Jun', windSpeed: 65, pressure: 996 },
      { lat: 14.5, lng: 66.5, day: '08 Jun', windSpeed: 115, pressure: 980 },
      { lat: 17.0, lng: 67.5, day: '10 Jun', windSpeed: 165, pressure: 960 },
      { lat: 20.0, lng: 67.2, day: '12 Jun', windSpeed: 175, pressure: 954 },
      { lat: 23.2, lng: 68.6, day: '15 Jun (Jakhau)', windSpeed: 125, pressure: 980 },
    ],
  },
];

const DWR_RADARS = [
  { id: 'chn', name: 'IMD Chennai DWR', lat: 13.08, lng: 80.27, rangeKm: 400, band: 'S-Band Doppler' },
  { id: 'vzg', name: 'IMD Visakhapatnam', lat: 17.68, lng: 83.21, rangeKm: 400, band: 'S-Band Doppler' },
  { id: 'kol', name: 'IMD Kolkata DWR', lat: 22.57, lng: 88.36, rangeKm: 400, band: 'S-Band Doppler' },
  { id: 'bom', name: 'IMD Mumbai DWR', lat: 18.92, lng: 72.83, rangeKm: 400, band: 'S-Band Doppler' },
  { id: 'koc', name: 'IMD Kochi DWR', lat: 9.93, lng: 76.26, rangeKm: 250, band: 'C-Band Doppler' },
];

export const EarthScienceMapVisualizer: React.FC = () => {
  const [activeLayers, setActiveLayers] = useState({
    sst: true,
    currents: true,
    argo: true,
    cyclone: true,
    radars: true,
  });

  const [selectedFloat, setSelectedFloat] = useState<ArgoFloat>(ARGO_FLOATS[0]);
  const [selectedCyclone, setSelectedCyclone] = useState<CycloneTrack>(CYCLONE_DATA[0]);
  const [activeProfileMetric, setActiveProfileMetric] = useState<'temp' | 'salinity' | 'oxygen'>('temp');
  const [isPlayingAnimation, setIsPlayingAnimation] = useState(true);
  const [timeStep, setTimeStep] = useState(3);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Toggle Layer Helper
  const toggleLayer = (layer: keyof typeof activeLayers) => {
    setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  // Convert Geo Lat/Lng to SVG Canvas X/Y Coordinates (Bounding Box: Lat 4° to 26°N, Lng 60° to 96°E)
  const geoToCanvas = (lat: number, lng: number, width: number, height: number) => {
    const minLat = 4;
    const maxLat = 26;
    const minLng = 60;
    const maxLng = 96;

    const x = ((lng - minLng) / (maxLng - minLng)) * width;
    const y = ((maxLat - lat) / (maxLat - minLat)) * height;
    return { x, y };
  };

  // Animation Loop for Current Particles on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let particles = Array.from({ length: 65 }, () => ({
      lat: 5 + Math.random() * 18,
      lng: 62 + Math.random() * 30,
      speed: 0.04 + Math.random() * 0.06,
      direction: Math.random() > 0.4 ? 1 : -1,
      size: 1.5 + Math.random() * 2,
      alpha: 0.2 + Math.random() * 0.7,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (activeLayers.currents) {
        ctx.fillStyle = '#0284c7';
        particles.forEach(p => {
          // Drift currents in clock-wise / gyre loop
          p.lng += p.speed * p.direction;
          p.lat += Math.sin(p.lng * 0.2) * 0.02;

          if (p.lng > 94) p.lng = 62;
          if (p.lng < 62) p.lng = 94;
          if (p.lat > 24) p.lat = 5;
          if (p.lat < 4) p.lat = 22;

          const { x, y } = geoToCanvas(p.lat, p.lng, canvas.width, canvas.height);

          ctx.beginPath();
          ctx.arc(x, y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(56, 189, 248, ${p.alpha * 0.8})`;
          ctx.fill();

          // Particle streak
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - p.speed * 80 * p.direction, y);
          ctx.strokeStyle = `rgba(14, 165, 233, ${p.alpha * 0.4})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        });
      }

      if (isPlayingAnimation) {
        animFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [activeLayers.currents, isPlayingAnimation]);

  return (
    <div className="space-y-6">
      {/* Top Header & Geospatial Control Panel */}
      <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-cyan-950 text-cyan-400 border border-cyan-700/60 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping mr-1"></span>
              Live Geospatial Telemetry
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Indian Ocean Basin & National Observation Grid</span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1 flex items-center space-x-2">
            <Compass className="w-5 h-5 text-cyan-400" />
            <span>Interactive Earth Science Visualizer & Radar Suite</span>
          </h2>
        </div>

        {/* Layer Toggle Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => toggleLayer('sst')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeLayers.sst
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/60 shadow-sm'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>SST Anomaly</span>
          </button>

          <button
            onClick={() => toggleLayer('currents')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeLayers.currents
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/60 shadow-sm'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Waves className="w-3.5 h-3.5" />
            <span>Ocean Currents</span>
          </button>

          <button
            onClick={() => toggleLayer('argo')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeLayers.argo
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/60 shadow-sm'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>ARGO Floats</span>
          </button>

          <button
            onClick={() => toggleLayer('cyclone')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeLayers.cyclone
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/60 shadow-sm'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Cyclone Track</span>
          </button>

          <button
            onClick={() => toggleLayer('radars')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeLayers.radars
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/60 shadow-sm'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Doppler Radars</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Map Canvas and HUD Overlay */}
        <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl p-4 relative overflow-hidden flex flex-col">
          {/* Top HUD Stats */}
          <div className="flex items-center justify-between z-20 pb-3 border-b border-slate-800/80 text-xs">
            <div className="flex items-center space-x-3 text-slate-300">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <strong>4 Active ARGO Floats</strong>
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-cyan-300">Avg SST: <strong>29.3°C</strong></span>
              <span className="text-slate-600">|</span>
              <span className="text-rose-400">Active Warning: <strong>Bay of Bengal VSCS</strong></span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsPlayingAnimation(!isPlayingAnimation)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors flex items-center space-x-1 cursor-pointer"
                title="Play/Pause Telemetry Stream"
              >
                {isPlayingAnimation ? <Pause className="w-3.5 h-3.5 text-cyan-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
                <span className="text-[10px] hidden sm:inline">{isPlayingAnimation ? 'Streaming' : 'Paused'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Map Visual Area */}
          <div className="relative w-full h-[450px] bg-[#071326] rounded-xl my-3 overflow-hidden border border-slate-800 flex items-center justify-center">
            {/* Background Grid Lines & Coordinates */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f2442_1px,transparent_1px),linear-gradient(to_bottom,#0f2442_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-60"></div>

            {/* SST Thermal Gradient Layer */}
            {activeLayers.sst && (
              <div className="absolute inset-0 opacity-35 pointer-events-none bg-[radial-gradient(ellipse_at_75%_40%,rgba(239,68,68,0.6)_0%,rgba(245,158,11,0.4)_40%,transparent_80%),radial-gradient(ellipse_at_25%_50%,rgba(245,158,11,0.5)_0%,rgba(6,182,212,0.3)_60%,transparent_80%)]"></div>
            )}

            {/* Animated Particles Canvas */}
            <canvas
              ref={canvasRef}
              width={700}
              height={450}
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
            />

            {/* SVG Vector Coastline & Geo Elements */}
            <svg
              viewBox="0 0 700 450"
              className="w-full h-full absolute inset-0 z-10"
              style={{ pointerEvents: 'none' }}
            >
              {/* Indian Subcontinent Stylized Polygon Vector */}
              <polygon
                points="240,40 380,45 420,110 460,160 480,210 440,280 370,360 350,380 330,350 280,290 250,230 220,170 200,120 220,60"
                fill="rgba(15, 23, 42, 0.92)"
                stroke="#38bdf8"
                strokeWidth="1.8"
                strokeDasharray="4 2"
              />

              {/* Sri Lanka Stylized */}
              <ellipse cx="375" cy="385" rx="14" ry="20" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" strokeWidth="1.5" />

              {/* Andaman & Nicobar Islands Arc */}
              <path
                d="M 580 230 Q 575 280 570 340"
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2.5"
                strokeDasharray="2 4"
              />
              <text x="590" y="270" fill="#94a3b8" fontSize="9" fontWeight="bold">Andaman Arc</text>

              {/* Labels for Basins */}
              <text x="130" y="240" fill="#38bdf8" fontSize="11" fontWeight="bold" opacity="0.6" letterSpacing="2">ARABIAN SEA</text>
              <text x="490" y="220" fill="#38bdf8" fontSize="11" fontWeight="bold" opacity="0.6" letterSpacing="2">BAY OF BENGAL</text>
              <text x="300" y="430" fill="#38bdf8" fontSize="10" fontWeight="bold" opacity="0.5" letterSpacing="2">EQUATORIAL INDIAN OCEAN</text>
              <text x="320" y="190" fill="#cbd5e1" fontSize="12" fontWeight="800" opacity="0.8">INDIA (MoES HQ)</text>

              {/* Doppler Radar Stations Coverage Rings */}
              {activeLayers.radars &&
                DWR_RADARS.map(radar => {
                  const { x, y } = geoToCanvas(radar.lat, radar.lng, 700, 450);
                  return (
                    <g key={radar.id}>
                      <circle cx={x} cy={y} r="45" fill="rgba(99, 102, 241, 0.08)" stroke="#818cf8" strokeWidth="1" strokeDasharray="3 3" />
                      <circle cx={x} cy={y} r="25" fill="none" stroke="#818cf8" strokeWidth="0.8" />
                      <circle cx={x} cy={y} r="3" fill="#6366f1" />
                      <text x={x + 6} y={y - 4} fill="#a5b4fc" fontSize="8" fontWeight="bold">{radar.name.replace('IMD ', '')}</text>
                    </g>
                  );
                })}

              {/* Cyclone Trajectory Path */}
              {activeLayers.cyclone && (
                <g>
                  {/* Cyclone Track Polyline */}
                  <path
                    d={selectedCyclone.points
                      .map((p, idx) => {
                        const { x, y } = geoToCanvas(p.lat, p.lng, 700, 450);
                        return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="6 3"
                  />

                  {/* Cyclone Track Nodes */}
                  {selectedCyclone.points.map((p, idx) => {
                    const { x, y } = geoToCanvas(p.lat, p.lng, 700, 450);
                    const isPeak = idx === 3;
                    return (
                      <g key={idx} style={{ pointerEvents: 'auto' }}>
                        <circle
                          cx={x}
                          cy={y}
                          r={isPeak ? 8 : 4.5}
                          fill={isPeak ? '#e11d48' : '#fda4af'}
                          stroke="#ffffff"
                          strokeWidth="1.5"
                        />
                        {isPeak && (
                          <circle cx={x} cy={y} r="16" fill="none" stroke="#f43f5e" strokeWidth="1.5" className="animate-ping" />
                        )}
                        <text x={x + 8} y={y + 3} fill="#fecdd3" fontSize="8" fontWeight="bold">
                          {p.day} ({p.windSpeed} km/h)
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}
            </svg>

            {/* Interactive ARGO Floats Pins (HTML Interactive Overlay) */}
            {activeLayers.argo &&
              ARGO_FLOATS.map(float => {
                const { x, y } = geoToCanvas(float.lat, float.lng, 700, 450);
                const isSelected = selectedFloat.id === float.id;
                return (
                  <button
                    key={float.id}
                    onClick={() => setSelectedFloat(float)}
                    style={{
                      left: `${(x / 700) * 100}%`,
                      top: `${(y / 450) * 100}%`,
                    }}
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-30 transition-transform hover:scale-125 cursor-pointer p-1 rounded-full group ${
                      isSelected
                        ? 'ring-4 ring-emerald-400/80 bg-emerald-500 scale-125'
                        : 'bg-emerald-400 hover:bg-emerald-300'
                    }`}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-950 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                    </div>

                    {/* Tooltip on Hover */}
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block bg-slate-900 text-white text-[10px] font-mono px-2.5 py-1 rounded-lg border border-slate-700 shadow-xl whitespace-nowrap z-50">
                      <strong>{float.name}</strong> • SST: {float.sst}°C
                    </div>
                  </button>
                );
              })}

            {/* Legend Overlay at Bottom Left */}
            <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md p-2.5 rounded-xl border border-slate-800 text-[10px] space-y-1.5 z-20 text-slate-300 shadow-lg">
              <div className="font-bold text-white uppercase text-[9px] tracking-wider mb-1">Geospatial Legend</div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span>Active ARGO Profiling Floats</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-0.5 bg-rose-500"></span>
                <span>Cyclone Trajectory Vector</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full border border-indigo-400 bg-indigo-500/20"></span>
                <span>IMD Doppler Weather Radar</span>
              </div>
            </div>
          </div>

          {/* Time Scrubber */}
          <div className="pt-2 flex items-center space-x-3 text-xs text-slate-400">
            <span className="font-mono text-[10px] text-cyan-400">T-72h</span>
            <input
              type="range"
              min="0"
              max="5"
              value={timeStep}
              onChange={e => setTimeStep(Number(e.target.value))}
              className="flex-1 accent-cyan-400 cursor-pointer"
            />
            <span className="font-mono text-[10px] text-rose-400">Landfall / Peak</span>
          </div>
        </div>

        {/* Right 4 Cols: Active Telemetry Telemetry Inspector & Depth Profiler */}
        <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
          {/* Float Vertical CTD Depth Profile Chart */}
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider font-mono">
                  CTD Profiler
                </span>
                <h3 className="text-xs font-bold text-white">{selectedFloat.name}</h3>
              </div>
              <span className="bg-emerald-950 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-700/60">
                Cycle #{selectedFloat.cycle}
              </span>
            </div>

            {/* Float Specs Grid */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">SST</span>
                <strong className="text-cyan-400 text-sm">{selectedFloat.sst}°C</strong>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Salinity</span>
                <strong className="text-emerald-400 text-sm">{selectedFloat.salinity} PSU</strong>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Battery</span>
                <strong className="text-amber-400 text-sm">{selectedFloat.battery}%</strong>
              </div>
            </div>

            {/* Metric Selector Tabs */}
            <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800 text-[10px] font-bold">
              <button
                onClick={() => setActiveProfileMetric('temp')}
                className={`flex-1 py-1 rounded-lg transition-all ${
                  activeProfileMetric === 'temp' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Temperature (°C)
              </button>
              <button
                onClick={() => setActiveProfileMetric('salinity')}
                className={`flex-1 py-1 rounded-lg transition-all ${
                  activeProfileMetric === 'salinity' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Salinity (PSU)
              </button>
              <button
                onClick={() => setActiveProfileMetric('oxygen')}
                className={`flex-1 py-1 rounded-lg transition-all ${
                  activeProfileMetric === 'oxygen' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Dissolved O₂
              </button>
            </div>

            {/* Depth Profile Chart (0 to 2000m) */}
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={selectedFloat.depthProfile}
                  margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={activeProfileMetric === 'temp' ? '#06b6d4' : activeProfileMetric === 'salinity' ? '#10b981' : '#f59e0b'} stopOpacity={0.8}/>
                      <stop offset="95%" stopColor={activeProfileMetric === 'temp' ? '#06b6d4' : activeProfileMetric === 'salinity' ? '#10b981' : '#f59e0b'} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="depth" stroke="#64748b" fontSize={9} unit="m" />
                  <YAxis stroke="#64748b" fontSize={9} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                  />
                  <Area
                    type="monotone"
                    dataKey={activeProfileMetric}
                    stroke={activeProfileMetric === 'temp' ? '#06b6d4' : activeProfileMetric === 'salinity' ? '#10b981' : '#f59e0b'}
                    fillOpacity={1}
                    fill="url(#colorMetric)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-slate-500 text-center font-mono">
              Depth Axis (0m Surface → 2,000m Abyssal Plain)
            </p>
          </div>

          {/* Cyclone Advisory Banner Card */}
          <div className="bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-950 p-4 rounded-2xl border border-rose-800/50 shadow-xl space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
                <span>IMD Early Warning Center</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">Bulletin #07</span>
            </div>
            <h4 className="text-xs font-extrabold text-white">{selectedCyclone.name}</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Track modeled via WRF-ARW 3km resolution. Landfall anticipated near Odisha coast within 36 hours. Storm surge model computes max elevation of 3.8m.
            </p>
            <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 font-mono">
              <span>Max Winds: <strong className="text-rose-400">{selectedCyclone.maxWindKmph} km/h</strong></span>
              <span>Central Press: <strong className="text-amber-400">{selectedCyclone.minPressureHpa} hPa</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
