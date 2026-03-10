import './style.css'
import { createIcons, Layout, Activity, ClipboardList, BarChart2, BookOpen, Check, Info, Search, ChevronRight, X } from 'lucide';

// Application State
const state = {
  currentScreen: 'dashboard',
  readinessScore: 84,
  user: 'QUANT_01',
  timestamp: new Date().toISOString().split('T')[0],
  showReport: false,
  lastSessionScore: 0,
  protocols: [
    { id: 1, time: '08:00', title: 'Creatine Monohydrate 5g', tag: 'Supplements', completed: true },
    { id: 2, time: '08:30', title: 'Dual N-Back Training (20 min)', tag: 'Cognitive', completed: false, active: true },
    { id: 3, time: '09:00', title: 'Cold Exposure (3 min)', tag: 'Longevity', completed: false },
    { id: 4, time: '13:00', title: 'Fasting Window: 16h', tag: 'Metabolic', completed: false },
  ]
};

// Navigation definition
const navItems = [
  { id: 'activity', label: 'Cortex', icon: Activity, screen: 'dashboard' },
  { id: 'clipboard-list', label: 'Regimen', icon: ClipboardList, screen: 'protocol' },
  { id: 'layout', label: 'Battery', icon: Layout, screen: 'assessment' },
  { id: 'bar-chart-2', label: 'Data', icon: BarChart2, screen: 'analytics' },
  { id: 'book-open', label: 'Codex', icon: BookOpen, screen: 'library' },
];

function init() {
  renderApp();
  renderScreen();
}

function renderApp() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <!-- Top Header -->
    <header id="app-header" class="border-b border-grid py-4 px-6 flex justify-between items-center bg-surface sticky top-0 z-50 transition-colors duration-300">
      <div class="flex items-center gap-2">
        <div class="w-4 h-4 bg-primary shadow-[0_0_10px_rgba(0,82,204,0.3)]"></div>
        <h1 class="text-lg uppercase tracking-widest font-display">NeuroQuant</h1>
      </div>
      <div class="font-mono text-[10px] text-text-muted flex flex-col items-end">
        <span>ID: ${state.user}</span>
        <span id="header-status">${state.timestamp} // READY</span>
      </div>
    </header>

    <!-- Main Content Area -->
    <main id="screen-container" class="flex-grow p-4 md:p-8 medical-grid scanline pb-24 transition-colors duration-300">
      <!-- Screens will inject here -->
    </main>

    <!-- Bottom Navigation -->
    <nav id="app-nav" class="fixed bottom-0 left-0 right-0 bg-surface border-t border-grid px-2 py-3 z-50 flex justify-around items-center transition-colors duration-300">
      ${navItems.map(item => `
        <button 
          data-screen="${item.screen}"
          class="nav-btn flex flex-col items-center gap-1 transition-all duration-200 group ${state.currentScreen === item.screen ? 'text-primary' : 'text-text-muted'}"
        >
          <i data-lucide="${item.id}" class="w-6 h-6"></i>
          <span class="text-[9px] uppercase font-mono tracking-tighter">${item.label}</span>
        </button>
      `).join('')}
    </nav>

    <!-- Overlay Layer -->
    <div id="overlay-container" class="hidden fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"></div>
  `;

  // Initialize Lucide Icons
  refreshIcons();

  // Attach event listeners
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const screenId = e.currentTarget.dataset.screen;
      switchScreen(screenId);
    });
  });
}

function refreshIcons() {
  createIcons({
    icons: {
      Activity, ClipboardList, Layout, BarChart2, BookOpen, Check, Info, Search, ChevronRight, X
    }
  });
}

function switchScreen(screenId) {
  state.currentScreen = screenId;

  const header = document.getElementById('app-header');
  const nav = document.getElementById('app-nav');
  const container = document.getElementById('screen-container');

  // Dark mode override for assessment
  if (screenId === 'assessment') {
    document.body.classList.add('bg-[#0F172A]', 'text-white');
    header.classList.add('bg-[#0F172A]', 'border-white/10');
    nav.classList.add('bg-[#0F172A]', 'border-white/10');
    container.classList.remove('medical-grid');
    document.getElementById('header-status').classList.remove('text-text-muted');
    document.getElementById('header-status').classList.add('text-accent');
  } else {
    document.body.classList.remove('bg-[#0F172A]', 'text-white');
    header.classList.remove('bg-[#0F172A]', 'border-white/10');
    nav.classList.remove('bg-[#0F172A]', 'border-white/10');
    container.classList.add('medical-grid');
    document.getElementById('header-status').classList.add('text-text-muted');
    document.getElementById('header-status').classList.remove('text-accent');
  }

  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.dataset.screen === screenId) {
      btn.classList.add('text-primary');
      btn.classList.remove('text-text-muted');
    } else {
      btn.classList.add('text-text-muted');
      btn.classList.remove('text-primary');
    }
  });

  renderScreen();
}

function renderScreen() {
  const container = document.querySelector('#screen-container');
  container.innerHTML = `<div class="animate-pulse flex flex-col items-center justify-center h-full text-text-muted font-mono uppercase tracking-widest text-[10px]">Syncing ${state.currentScreen} data stream...</div>`;

  setTimeout(() => {
    switch (state.currentScreen) {
      case 'dashboard': renderDashboard(container); break;
      case 'protocol': renderProtocol(container); break;
      case 'assessment': renderAssessment(container); break;
      case 'analytics': renderAnalytics(container); break;
      case 'library': renderLibrary(container); break;
    }
    refreshIcons();
  }, 350);
}

function renderDashboard(container) {
  container.innerHTML = `
    <!-- Aggregate Score Section -->
    <section class="mb-8 py-4">
      <div class="flex flex-col items-center">
        <span class="data-label">Aggregate NeuroScore</span>
        <h2 class="text-8xl font-display text-primary leading-none mb-2 drop-shadow-[0_0_15px_rgba(0,82,204,0.2)]">${state.readinessScore}</h2>
        <div class="flex items-center gap-2">
          <span class="font-mono text-xs text-accent">Δ +2.4%</span>
          <span class="font-mono text-[10px] text-text-muted">vs 30d baseline</span>
        </div>
      </div>
    </section>

    <!-- Radar Chart Placeholder -->
    <section class="card-clinical mb-6">
      <div class="flex justify-between items-center mb-4 border-b border-grid pb-2">
        <span class="text-xs uppercase font-display tracking-widest">Cognitive Domain Map</span>
        <span class="font-mono text-[9px] text-text-muted uppercase">Interactive</span>
      </div>
      <div class="aspect-square w-full flex items-center justify-center bg-bg/5 relative overflow-hidden p-6">
        <svg viewBox="0 0 100 100" class="w-full h-full opacity-70">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#E2E8F0" stroke-width="0.5" stroke-dasharray="2,2" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#E2E8F0" stroke-width="0.5" stroke-dasharray="2,2" />
          <circle cx="50" cy="50" r="15" fill="none" stroke="#E2E8F0" stroke-width="0.5" stroke-dasharray="2,2" />
          <line x1="50" y1="5" x2="50" y2="95" stroke="#E2E8F0" stroke-width="0.5" />
          <line x1="5" y1="50" x2="95" y2="50" stroke="#E2E8F0" stroke-width="0.5" />
          <polyline points="50,12 85,38 72,75 50,88 28,75 15,38" fill="rgba(0, 82, 204, 0.15)" stroke="#0052CC" stroke-width="1.5" />
          <!-- Labels -->
          <text x="50" y="4" text-anchor="middle" font-size="3" fill="#64748B" font-family="JetBrains Mono">FOCUS</text>
          <text x="96" y="50" text-anchor="end" font-size="3" fill="#64748B" font-family="JetBrains Mono">SPEED</text>
          <text x="4" y="50" text-anchor="start" font-size="3" fill="#64748B" font-family="JetBrains Mono">MEMORY</text>
        </svg>
      </div>
    </section>

    <!-- Metric Tickers -->
    <section class="flex gap-4 overflow-x-auto no-scrollbar pb-6">
      ${['HRV 52ms', 'SLEEP 7h 12m', 'GLUCOSE 92mg/dL', 'TEMP 36.4C'].map(m => `
        <div class="flex-shrink-0 card-clinical py-2 px-6">
          <span class="font-mono text-[11px] whitespace-nowrap uppercase tracking-tighter">${m}</span>
        </div>
      `).join('')}
    </section>

    <!-- Immediate Actions -->
    <section class="space-y-3">
      <div class="flex justify-between items-center mb-4">
        <span class="data-label">Pending Protocols</span>
        <span class="text-xs font-mono text-primary animate-pulse">03 BLOCKS REMAINING</span>
      </div>
      <button onclick="window.switchScreen('protocol')" class="w-full btn-sharp-primary py-4">Execute Regimen</button>
      <button onclick="window.switchScreen('assessment')" class="w-full btn-sharp text-xs">Run Calibration Check</button>
    </section>
  `;
}

function renderProtocol(container) {
  container.innerHTML = `
    <header class="mb-8 flex justify-between items-end">
      <div>
        <h2 class="text-3xl uppercase tracking-tighter font-display">Regimen</h2>
        <p class="data-label text-accent">ACTIVE_DAILY_PROTOCOLS</p>
      </div>
      <div class="font-mono text-right">
        <div class="text-[9px] text-text-muted uppercase">Cycle Tracker</div>
        <div class="text-xs text-primary">${state.timestamp}</div>
      </div>
    </header>

    <div class="space-y-5 relative">
      <div class="absolute left-4 top-2 bottom-2 w-[1px] bg-grid z-0 opacity-50"></div>

      ${state.protocols.map(p => `
        <div class="pl-12 relative z-10 flex items-center">
          <div class="absolute left-2.5 w-4 h-4 bg-white border border-grid ring-8 ring-bg flex items-center justify-center">
            ${p.completed ? '<div class="w-2 h-2 bg-accent"></div>' : ''}
            ${p.active ? '<div class="w-2 h-2 bg-primary animate-ping"></div>' : ''}
          </div>
          
          <div class="flex-grow card-clinical flex justify-between items-center transition-all ${p.completed ? 'opacity-50 grayscale' : 'hover:border-primary'}">
            <div>
              <span class="font-mono text-[9px] text-text-muted uppercase">${p.time} UTC</span>
              <h3 class="font-display text-sm uppercase mt-1 ${p.completed ? 'line-through decoration-primary decoration-2' : ''}">${p.title}</h3>
              <div class="mt-2 inline-block px-2 py-0.5 bg-bg border border-grid font-mono text-[8px] uppercase text-text-muted">${p.tag}</div>
            </div>
            <button onclick="window.toggleProtocol(${p.id})" class="w-8 h-8 border border-grid flex items-center justify-center hover:bg-bg active:scale-95 transition-all">
              ${p.completed ? '<i data-lucide="check" class="w-5 h-5 text-accent"></i>' : ''}
            </button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="mt-12 p-5 card-clinical bg-primary/5 border-dashed border-primary/20">
      <div class="flex items-start gap-3">
        <i data-lucide="info" class="w-5 h-5 text-primary mt-1"></i>
        <p class="text-[10px] font-mono leading-relaxed text-text-main uppercase opacity-70">
          Optimization Alert: User response to Creatine shows 4% variance reduction in speed metrics. Continue current dosage.
        </p>
      </div>
    </div>
  `;
}

function renderAssessment(container) {
  container.innerHTML = `
    <div class="h-full flex flex-col">
      <header class="flex justify-between items-center mb-16">
        <div class="font-mono">
          <div class="text-[9px] text-accent uppercase tracking-widest">Assessment Battery</div>
          <div class="text-base font-display">D-N-BACK // LEVEL_02</div>
        </div>
        <div class="text-right font-mono">
          <div class="text-[9px] text-white/30 uppercase">Session Index</div>
          <div class="text-xl text-accent">1,250</div>
        </div>
      </header>

      <div class="flex-grow flex flex-col items-center justify-center">
        <div class="w-72 h-72 border border-white/5 bg-white/[0.02] flex items-center justify-center relative">
          <!-- Stimulus Area -->
          <div id="stimulus" class="w-12 h-12 bg-white shadow-[0_0_30px_rgba(255,255,255,0.6)] animate-pulse transition-all duration-300"></div>
          
          <!-- HUD Grid -->
          <div class="absolute inset-x-0 h-[1px] top-1/2 bg-white/5"></div>
          <div class="absolute inset-y-0 w-[1px] left-1/2 bg-white/5"></div>
          
          <div class="absolute top-3 left-3 font-mono text-[8px] text-accent/40 uppercase tracking-tighter">STREAM_01: LIVE</div>
          <div class="absolute bottom-3 right-3 font-mono text-[8px] text-accent/40 uppercase tracking-tighter">LATENCY: 12ms</div>
        </div>
        <p class="mt-12 font-display uppercase tracking-[0.3em] text-[9px] text-white/40 animate-pulse">Awaiting Cognitive Match</p>
      </div>

      <div class="grid grid-cols-2 gap-4 mt-auto mb-6">
        <button onclick="window.finishAssessment()" class="btn-sharp border-white text-white hover:bg-white hover:text-[#0F172A] py-8 text-lg font-display tracking-widest transition-all">MATCH</button>
        <button onclick="window.finishAssessment()" class="btn-sharp border-white text-white hover:bg-white hover:text-[#0F172A] py-8 text-lg font-display tracking-widest transition-all">NO MATCH</button>
      </div>
      
      <button onclick="window.switchScreen('dashboard')" class="text-center font-mono text-[10px] text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors mb-6">Abort Pulse</button>
    </div>
  `;
}

function renderAnalytics(container) {
  container.innerHTML = `
    <h2 class="text-3xl uppercase tracking-tighter font-display mb-8">Longitudinal</h2>
    
    <div class="flex gap-6 mb-8 border-b border-grid">
      ${['GLOBAL', 'MEMORY', 'PROCESSING', 'FOCUS'].map(t => `
        <button class="pb-3 px-1 font-mono text-[10px] uppercase tracking-widest ${t === 'GLOBAL' ? 'border-b-2 border-primary text-primary' : 'text-text-muted hover:text-text-main'}">${t}</button>
      `).join('')}
    </div>
    
    <div class="card-clinical mb-8">
      <div class="flex justify-between items-center mb-6">
        <span class="data-label">30-Day Efficiency Baseline</span>
        <div class="px-2 py-0.5 border border-accent/20 bg-accent/5 font-mono text-[8px] text-accent">CALCULATING...</div>
      </div>
      <div class="h-56 flex items-end gap-2 px-3">
        ${[40, 65, 50, 75, 45, 90, 85, 95].map(h => `
          <div class="flex-grow bg-primary/20 hover:bg-primary transition-all duration-300 cursor-crosshair group relative" style="height: ${h}%">
            <div class="absolute inset-x-0 -top-7 text-center opacity-0 group-hover:opacity-100 font-mono text-[9px] text-primary font-bold transition-opacity">${h}pt</div>
          </div>
        `).join('')}
      </div>
      <div class="flex justify-between mt-4 font-mono text-[9px] text-text-muted uppercase">
        <span>Cycle start</span>
        <span>Current phase</span>
      </div>
    </div>

    <div class="card-clinical bg-bg border-dashed space-y-3">
      <div class="data-label text-accent font-bold">Insight Engine Report</div>
      <p class="text-xs font-body leading-relaxed text-text-main/80">
        CORRELATION DETECTED: HYDRATION PHASES >= 500ML PRIOR TO ASSESSMENT CORRELATE WITH 9% DECREASE IN REACTION LATENCY.
      </p>
    </div>
  `;
}

function renderLibrary(container) {
  container.innerHTML = `
    <h2 class="text-3xl uppercase tracking-tighter font-display mb-8">Codex</h2>
    
    <div class="relative mb-10">
      <i data-lucide="search" class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"></i>
      <input type="text" placeholder="Search DOI // Scientific Database..." class="w-full bg-surface border border-grid rounded-none pl-12 pr-4 py-4 font-mono text-xs focus:outline-none focus:border-primary placeholder:opacity-50 transition-all" />
    </div>

    <div class="space-y-4">
      ${[
      { id: 892, title: "NGF Synthesis modulation via Hericium Erinaceus", source: "Cell Metabolism", year: 2024 },
      { id: 412, title: "Neural adaptivity in working memory loops", source: "Neuroscience", year: 2023 },
      { id: 105, title: "Photobiomodulation and Mitochondrial potential", source: "Harvard Med", year: 2023 }
    ].map(p => `
        <div class="card-clinical flex justify-between items-center group hover:border-primary hover:translate-x-1 transition-all cursor-pointer">
          <div class="flex-grow pr-6">
            <h3 class="text-sm font-display uppercase group-hover:text-primary transition-colors leading-tight mb-3">${p.title}</h3>
            <div class="flex gap-4 font-mono text-[8px] text-text-muted uppercase">
              <span>DOI: ${p.id}</span>
              <span>${p.source}</span>
              <span class="text-accent">${p.year}</span>
            </div>
          </div>
          <i data-lucide="chevron-right" class="w-5 h-5 text-grid group-hover:text-primary transition-colors"></i>
        </div>
      `).join('')}
    </div>
  `;
}

// Global UI Logic
window.switchScreen = switchScreen;

window.toggleProtocol = (id) => {
  const p = state.protocols.find(x => x.id === id);
  if (p) {
    p.completed = !p.completed;
    // Score update simulation
    state.readinessScore += p.completed ? 1 : -1;
  }
  renderScreen();
};

window.finishAssessment = () => {
  // Logic for completing the assessment flow
  state.lastSessionScore = 1420;
  state.readinessScore += 2;

  // Mark the assessment item as complete in protocols
  const nBackProtocol = state.protocols.find(p => p.tag === 'Cognitive');
  if (nBackProtocol) nBackProtocol.completed = true;

  // Show the report overlay
  const overlay = document.getElementById('overlay-container');
  overlay.innerHTML = `
    <div class="w-full max-w-sm card-clinical bg-surface opacity-0 translate-y-10 transition-all duration-500 flex flex-col items-center text-center p-10" id="report-modal">
      <div class="w-16 h-1 w-16 bg-primary mb-8 shadow-[0_0_15px_rgba(0,82,204,0.3)]"></div>
      <span class="data-label text-accent font-bold mb-2">Assessment Results Verified</span>
      <h3 class="text-3xl font-display uppercase mb-6 tracking-tight">Session Success</h3>
      
      <div class="grid grid-cols-2 w-full gap-4 mb-10">
        <div class="border border-grid p-4">
          <div class="data-label mb-1">Raw Precision</div>
          <div class="text-lg font-mono">98.4%</div>
        </div>
        <div class="border border-grid p-4">
          <div class="data-label mb-1">Baseline Δ</div>
          <div class="text-lg font-mono text-accent">+1.2%</div>
        </div>
      </div>

      <div class="w-full h-1 bg-grid mb-10">
        <div class="h-full bg-primary w-[98.4%]"></div>
      </div>

      <button onclick="window.closeReport()" class="w-full btn-sharp-primary py-4 font-bold">ACKNOWLEDGE & COMMIT</button>
    </div>
  `;
  overlay.classList.remove('hidden');
  setTimeout(() => {
    document.getElementById('report-modal').classList.remove('opacity-0', 'translate-y-10');
  }, 10);
};

window.closeReport = () => {
  const modal = document.getElementById('report-modal');
  modal.classList.add('opacity-0', 'translate-y-10');
  setTimeout(() => {
    document.getElementById('overlay-container').classList.add('hidden');
    switchScreen('dashboard');
  }, 400);
};

init();
