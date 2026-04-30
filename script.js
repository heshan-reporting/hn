/* ================================================================
   THAT'S MINING — CMM CAMPAIGN DASHBOARD
   script.js · All interactivity, charts, heatmap renderer
   ================================================================ */

/* ── GLOBALS ───────────────────────────────────────────────── */
const D = dashboardData;
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);
let chartInstances = {};
let heatmapInstance = null;
let currentHeatmapMode = 'all';
let tableSortCol = 'spend';
let tableSortDir = 'desc';
let tableCurrentPage = 1;
const TABLE_PAGE_SIZE = 8;
let filteredCampaigns = [...D.campaigns];

/* ── FORMAT HELPERS ────────────────────────────────────────── */
const fmt = {
  currency: (v, sym='$') => v == null ? 'N/A' : `${sym}${v.toLocaleString('en-AU', {minimumFractionDigits:2, maximumFractionDigits:2})}`,
  num:      v => v == null ? 'N/A' : Math.round(v).toLocaleString('en-AU'),
  pct:      (v, dp=1) => v == null ? 'N/A' : `${parseFloat(v).toFixed(dp)}%`,
  short:    v => v == null ? 'N/A' : v >= 1e6 ? `${(v/1e6).toFixed(2)}M` : v >= 1e3 ? `${(v/1e3).toFixed(1)}K` : v.toFixed(0),
  truncate: (s, n=14) => s.length > n ? s.slice(0,n)+'…' : s
};

/* ── COUNT-UP ANIMATION ─────────────────────────────────────── */
function countUp(el, target, duration=800, prefix='', suffix='', decimals=0) {
  if (target == null || isNaN(target)) { el.textContent = prefix + 'N/A'; return; }
  const start = performance.now();
  const update = now => {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1-t, 3);
    const val = target * ease;
    el.textContent = prefix + (decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-AU')) + suffix;
    if (t < 1) requestAnimationFrame(update);
    else el.textContent = prefix + (decimals > 0 ? target.toFixed(decimals) : Math.round(target).toLocaleString('en-AU')) + suffix;
  };
  requestAnimationFrame(update);
}

/* ── TYPEWRITER ─────────────────────────────────────────────── */
function typewriter(el, text, speed=16, onDone) {
  el.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  cursor.textContent = '|';
  el.appendChild(cursor);
  let i = 0;
  const type = () => {
    if (i < text.length) {
      cursor.insertAdjacentText('beforebegin', text[i++]);
      setTimeout(type, speed);
    } else {
      cursor.remove();
      if (onDone) onDone();
    }
  };
  setTimeout(type, 300);
}

/* ── FADE SLIDE UP ──────────────────────────────────────────── */
function fadeSlideUp(el, text, delay=0) {
  if (!el) return;
  el.textContent = text;
  el.style.opacity = '0';
  el.style.transform = 'translateY(12px)';
  setTimeout(() => {
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, delay);
}

/* ── DELTA PILL ─────────────────────────────────────────────── */
function deltaPill(val, invert=false, label='') {
  if (val == null) return '<span class="kpi-delta neutral">— No prior data</span>';
  const pos = invert ? val < 0 : val > 0;
  const cls = pos ? 'up' : 'down';
  const arrow = val > 0 ? '▲' : '▼';
  return `<span class="kpi-delta ${cls}">${arrow} ${Math.abs(val).toFixed(1)}%${label}</span>`;
}

/* ── INSIGHT ACCORDION ───────────────────────────────────────── */
function buildInsightAccordion(text, label='💬 What does this mean?') {
  const triggerId = 'insight-' + Math.random().toString(36).slice(2);
  const panelId   = 'panel-'   + Math.random().toString(36).slice(2);
  return `
    <div class="kpi-insight-trigger" id="${triggerId}" onclick="toggleInsight('${triggerId}','${panelId}')">
      <span>${label}</span>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
        <path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
      </svg>
    </div>
    <div class="kpi-insight-panel" id="${panelId}">
      <div class="kpi-insight-panel-inner">${text}</div>
    </div>`;
}
window.toggleInsight = (tid, pid) => {
  const trigger = $(tid), panel = $(pid);
  trigger.classList.toggle('open');
  panel.classList.toggle('open');
};

/* ── CHART DEFAULTS ──────────────────────────────────────────── */
Chart.defaults.color = '#8A8A9A';
Chart.defaults.font.family = 'Inter';
Chart.defaults.font.size = 11;

function destroyChart(id) {
  if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; }
}

function chartDefaults(overrides={}) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 600 },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#18181F',
        borderColor: '#2A2A38',
        borderWidth: 1,
        titleColor: '#F0F0F5',
        bodyColor: '#8A8A9A',
        padding: 10,
        cornerRadius: 10,
      }
    },
    scales: {
      x: { grid: { color: '#2A2A38' }, ticks: { color: '#55556A' } },
      y: { grid: { color: '#2A2A38' }, ticks: { color: '#55556A' } }
    },
    ...overrides
  };
}

/* ════════════════════════════════════════════════════════════
   SECTION BUILDERS
   ════════════════════════════════════════════════════════════ */

/* ── BUILD KPI CARDS (OVERVIEW) ────────────────────────────── */
function buildKPICards() {
  const c = D.weekly.current;
  const cards = [
    {
      label: 'Total Spend', value: c.spend, prefix:'$', suffix:'', decimals:0,
      delta: null, invertDelta: false,
      comparison: 'AUD · 7-day billing period',
      secondary: `${c.activeCampaigns} active campaigns`,
      insight: D.kpiInsights.spend, key:'spend'
    },
    {
      label: 'Total Results', value: c.totalResults, prefix:'', suffix:'', decimals:0,
      delta: null, invertDelta: false,
      comparison: `${c.leads} quiz leads + ${c.conversions} job conversions`,
      secondary: 'Instant Forms + Job Portal Conversions',
      insight: D.kpiInsights.leads, key:'leads'
    },
    {
      label: 'Cost Per Result', value: c.cpl, prefix:'$', suffix:'', decimals:2,
      delta: null, invertDelta: true,
      comparison: 'Weighted avg across lead+conversion campaigns',
      secondary: 'Job Portal: $3.21 · Quiz: $3.33–$4.45',
      insight: D.kpiInsights.cpl, key:'cpl'
    },
    {
      label: 'Account CPM', value: c.cpm, prefix:'$', suffix:'', decimals:2,
      delta: null, invertDelta: true,
      comparison: 'Total spend ÷ total impressions × 1,000',
      secondary: 'Across all 20 campaign segments',
      insight: D.kpiInsights.cpm, key:'cpm'
    },
    {
      label: 'Total Impressions', value: c.impressions, prefix:'', suffix:'', decimals:0,
      delta: null, invertDelta: false,
      comparison: 'All campaigns combined',
      secondary: '5.6M+ across Facebook & Instagram',
      insight: D.kpiInsights.results, key:'results'
    }
  ];

  const grid = $('kpi-grid');
  grid.innerHTML = '';
  cards.forEach((card, i) => {
    const div = document.createElement('div');
    div.className = 'kpi-card';
    div.style.animationDelay = `${i * 60}ms`;
    div.innerHTML = `
      <div class="kpi-label">${card.label}</div>
      <div class="kpi-value" id="kpi-val-${card.key}">0</div>
      ${deltaPill(card.delta, card.invertDelta)}
      <div class="kpi-comparison">${card.comparison}</div>
      <div class="kpi-secondary">${card.secondary}</div>
      ${buildInsightAccordion(card.insight)}
    `;
    grid.appendChild(div);
    const valEl = div.querySelector(`#kpi-val-${card.key}`);
    setTimeout(() => {
      countUp(valEl, card.value, 800, card.prefix, '', card.decimals);
    }, 200 + i * 80);
  });
}

/* ── BUILD WEEKLY SUMMARY ───────────────────────────────────── */
function buildWeeklySummary() {
  const titleEl = $('weekly-summary-title');
  titleEl.textContent = `Weekly Summary — ${D.meta.currentWeek}`;
  if (D.meta.noPriorWeek) $('no-prior-week-notice').style.display = 'flex';

  const bodyEl = $('weekly-summary-body');
  typewriter(bodyEl, D.weeklySummary, 14, () => {
    buildSummaryPills('weekly-summary-pills', [
      { label:'Results', val:D.weekly.current.totalResults, cls:'blue', suffix:' total' },
      { label:'CPL', val:'$'+D.weekly.current.cpl.toFixed(2), cls:'green' },
      { label:'CPM', val:'$'+D.weekly.current.cpm.toFixed(2), cls:'amber' }
    ]);
  });
}

/* ── BUILD REACH SUMMARY ────────────────────────────────────── */
function buildReachSummary() {
  fadeSlideUp($('reach-summary-body'), D.reachSummary, 400);

  const table = $('reach-stats-table');
  const rows = [
    { label:'Total Impressions', val: fmt.short(D.weekly.current.impressions) },
    { label:'Landing Page Views', val: fmt.num(D.weekly.current.landingPageViews) },
    { label:'Post Engagements', val: fmt.num(D.weekly.current.postEngagements) },
    { label:'Account CPM', val: fmt.currency(D.weekly.current.cpm) },
    { label:'Active Campaigns', val: D.weekly.current.activeCampaigns },
  ];
  table.innerHTML = rows.map(r => `
    <div class="reach-stats-row">
      <span>${r.label}</span>
      <span class="reach-stats-val">${r.val}</span>
    </div>`).join('');
}

/* ── BUILD SNAPSHOT CARDS ───────────────────────────────────── */
function buildSnapshotCards() {
  const c = D.weekly.current;
  const cards = [
    { label:'Total Impressions', icon:'📊', val: c.impressions, display: fmt.short(c.impressions), fillPct:85, insight: D.snapshotInsights.impressions },
    { label:'Landing Page Views', icon:'🔗', val: c.landingPageViews, display: fmt.num(c.landingPageViews), fillPct:45, insight: D.snapshotInsights.landingPageViews },
    { label:'Post Engagements', icon:'👍', val: c.postEngagements, display: fmt.num(c.postEngagements), fillPct:60, insight: D.snapshotInsights.engagements },
    { label:'Active Campaigns', icon:'🎯', val: c.activeCampaigns, display: c.activeCampaigns, fillPct:35, insight: D.snapshotInsights.frequency },
  ];
  const grid = $('snapshot-grid');
  grid.innerHTML = '';
  cards.forEach((card, i) => {
    const div = document.createElement('div');
    div.className = 'snap-card';
    div.style.animationDelay = `${120 + i * 80}ms`;
    div.innerHTML = `
      <div class="snap-label">${card.label}</div>
      <div class="snap-icon">${card.icon}</div>
      <div class="snap-value">${card.display}</div>
      <div class="snap-bar-track">
        <div class="snap-bar-fill" style="width:0%" data-pct="${card.fillPct}"></div>
      </div>
      ${buildInsightAccordion(card.insight, '💬 What does this mean?')}
    `;
    grid.appendChild(div);
    setTimeout(() => {
      div.querySelector('.snap-bar-fill').style.width = card.fillPct + '%';
    }, 500 + i * 80);
  });
}

/* ── SUMMARY PILLS HELPER ────────────────────────────────────── */
function buildSummaryPills(containerId, pills) {
  const container = $(containerId);
  if (!container) return;
  container.innerHTML = '';
  pills.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = `s-pill ${p.cls}`;
    el.style.animationDelay = `${i * 80}ms`;
    el.textContent = `${p.label} ${p.val}${p.suffix||''}`;
    container.appendChild(el);
  });
}

/* ── BUILD CAMPAIGN CARDS ────────────────────────────────────── */
function buildCampaignCards(containerId, campaigns) {
  const container = $(containerId);
  if (!container) return;
  container.innerHTML = '';

  const typeColors = {
    awareness: 'dot-awareness', lead_gen: 'dot-lead_gen',
    conversion: 'dot-conversion', traffic: 'dot-traffic', engagement: 'dot-engagement'
  };
  const typeLabels = {
    awareness: 'Awareness', lead_gen: 'Lead Gen',
    conversion: 'Conversion', traffic: 'Traffic', engagement: 'Engagement'
  };

  campaigns.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'campaign-card searchable-item';
    div.setAttribute('data-name', c.name.toLowerCase());
    div.setAttribute('data-type', c.type);
    div.style.animationDelay = `${i * 40}ms`;

    const statusCls = `status-${c.status}`;
    const statusLabel = c.status === 'recently_completed' ? 'Completed' : c.status.charAt(0).toUpperCase() + c.status.slice(1);

    const metric1 = c.type === 'lead_gen' || c.type === 'conversion'
      ? `<div class="campaign-metric"><div class="campaign-metric-label">Results</div><div class="campaign-metric-value">${fmt.num(c.results)}</div></div>`
      : `<div class="campaign-metric"><div class="campaign-metric-label">Reach</div><div class="campaign-metric-value">${fmt.short(c.reach)}</div></div>`;

    const cplMetric = c.cpl != null
      ? `<div class="campaign-metric"><div class="campaign-metric-label">Cost/Result</div><div class="campaign-metric-value">${fmt.currency(c.cpl)}</div></div>`
      : `<div class="campaign-metric"><div class="campaign-metric-label">CPM</div><div class="campaign-metric-value">${fmt.currency(c.cpm)}</div></div>`;

    div.innerHTML = `
      <div class="campaign-card-top">
        <span class="campaign-type-dot ${typeColors[c.type]||'dot-awareness'}"></span>
        <span class="campaign-name">${c.name}</span>
        <span class="status-badge ${statusCls}">${statusLabel}</span>
      </div>
      <div class="campaign-metrics">
        <div class="campaign-metric">
          <div class="campaign-metric-label">Spend</div>
          <div class="campaign-metric-value">${fmt.currency(c.spend)}</div>
        </div>
        <div class="campaign-metric">
          <div class="campaign-metric-label">Impressions</div>
          <div class="campaign-metric-value">${fmt.short(c.impressions)}</div>
        </div>
        ${metric1}
        ${cplMetric}
      </div>
      <div style="font-size:10px;color:var(--text-muted)">CPM ${fmt.currency(c.cpm)} · Freq ${c.frequency.toFixed(2)}</div>
      ${c.flag ? `<div class="campaign-flag">⚠️ ${c.flag}</div>` : ''}
      ${c.clarityFlag ? `<div class="campaign-clarity-flag">🖱️ ${c.clarityFlag}</div>` : ''}
    `;
    container.appendChild(div);
  });
}

/* ── BUILD CHART: CAMPAIGN PERFORMANCE ──────────────────────── */
function buildChartCampaign(metric='spend') {
  destroyChart('campaign');
  const sorted = [...D.campaigns].sort((a,b) => (b[metric]||0) - (a[metric]||0)).slice(0,10);
  const labels = sorted.map(c => fmt.truncate(c.shortName, 14));
  const fullNames = sorted.map(c => c.name);
  const values = sorted.map(c => c[metric] || 0);
  const prefixMap = { spend:'$', results:'', cpm:'$' };
  const colors = sorted.map(c => {
    if (c.type === 'lead_gen' || c.type === 'conversion') return 'rgba(16,185,129,0.7)';
    if (c.type === 'awareness') return 'rgba(79,110,247,0.7)';
    if (c.type === 'engagement') return 'rgba(245,158,11,0.7)';
    return 'rgba(139,92,246,0.7)';
  });

  const ctx = $('chart-campaign').getContext('2d');
  chartInstances['campaign'] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ data: values, backgroundColor: colors, borderRadius: 6, borderSkipped: false }]
    },
    options: {
      ...chartDefaults(),
      plugins: {
        ...chartDefaults().plugins,
        tooltip: {
          ...chartDefaults().plugins.tooltip,
          callbacks: {
            title: (items) => fullNames[items[0].dataIndex],
            label: (item) => `${prefixMap[metric]}${item.raw.toLocaleString('en-AU', {minimumFractionDigits: metric==='results'?0:2, maximumFractionDigits:2})}`
          }
        }
      },
      scales: {
        x: { grid:{color:'#2A2A38'}, ticks:{ color:'#55556A', maxRotation:45, minRotation:45, font:{size:10} } },
        y: { grid:{color:'#2A2A38'}, ticks:{ color:'#55556A' } }
      }
    }
  });
}

/* ── BUILD CHART: SPEND BY TYPE ──────────────────────────────── */
function buildChartSpendType() {
  destroyChart('spend-type');
  const types = {};
  D.campaigns.forEach(c => { types[c.type] = (types[c.type]||0) + c.spend; });
  const labels = Object.keys(types).map(t => ({
    awareness:'Awareness', lead_gen:'Lead Gen', conversion:'Conversion',
    traffic:'Traffic', engagement:'Engagement'
  }[t]||t));
  const values = Object.values(types);
  const colors = ['#4F6EF7','#10B981','#8B5CF6','#F97316','#F59E0B'];

  const ctx = $('chart-spend-type').getContext('2d');
  chartInstances['spend-type'] = new Chart(ctx, {
    type: 'doughnut',
    data: { labels, datasets: [{ data: values, backgroundColor: colors, borderColor:'#18181F', borderWidth:3 }] },
    options: {
      responsive: true, maintainAspectRatio: false, animation:{duration:600},
      cutout:'65%',
      plugins: {
        legend: { display:true, position:'right', labels:{ color:'#8A8A9A', padding:12, font:{size:11} } },
        tooltip: {
          ...chartDefaults().plugins.tooltip,
          callbacks: { label: i => `$${i.raw.toLocaleString('en-AU', {minimumFractionDigits:2, maximumFractionDigits:2})}` }
        }
      }
    }
  });
}

/* ── BUILD CHART: ALL IMPRESSIONS ────────────────────────────── */
function buildChartAllImpressions(sortBy='impressions') {
  destroyChart('all-impressions');
  const sorted = [...D.campaigns].sort((a,b) => (b[sortBy]||0) - (a[sortBy]||0));
  const typeColors = {
    awareness:'rgba(79,110,247,0.65)', lead_gen:'rgba(16,185,129,0.65)',
    conversion:'rgba(139,92,246,0.65)', traffic:'rgba(249,115,22,0.65)', engagement:'rgba(245,158,11,0.65)'
  };
  const ctx = $('chart-all-impressions').getContext('2d');
  chartInstances['all-impressions'] = new Chart(ctx, {
    type:'bar',
    data: {
      labels: sorted.map(c => fmt.truncate(c.shortName,16)),
      datasets: [{
        data: sorted.map(c => c[sortBy]||0),
        backgroundColor: sorted.map(c => typeColors[c.type]||'rgba(79,110,247,0.6)'),
        borderRadius:4, borderSkipped:false
      }]
    },
    options: {
      ...chartDefaults(),
      indexAxis:'y',
      plugins: {
        ...chartDefaults().plugins,
        tooltip: {
          ...chartDefaults().plugins.tooltip,
          callbacks: {
            title: (items) => sorted[items[0].dataIndex].name,
            label: (item) => sortBy==='spend' ? `$${item.raw.toLocaleString('en-AU',{minimumFractionDigits:2})}` : item.raw.toLocaleString('en-AU')
          }
        }
      },
      scales: {
        x: { grid:{color:'#2A2A38'}, ticks:{color:'#55556A'} },
        y: { grid:{display:false}, ticks:{color:'#8A8A9A', font:{size:10}} }
      }
    }
  });
}

/* ── BUILD CHART: LEAD BY CAMPAIGN ──────────────────────────── */
function buildChartLeadByCampaign() {
  destroyChart('lead-by-campaign');
  const lc = D.campaigns.filter(c => c.type==='lead_gen'||c.type==='conversion');
  const ctx = $('chart-lead-by-campaign');
  if (!ctx) return;
  chartInstances['lead-by-campaign'] = new Chart(ctx.getContext('2d'), {
    type:'bar',
    data: {
      labels: lc.map(c => fmt.truncate(c.shortName,14)),
      datasets: [{
        label:'Results', data: lc.map(c=>c.results),
        backgroundColor: lc.map(c => c.type==='conversion' ? 'rgba(139,92,246,0.7)' : 'rgba(16,185,129,0.7)'),
        borderRadius:6, borderSkipped:false
      }]
    },
    options: {
      ...chartDefaults(),
      plugins:{
        ...chartDefaults().plugins,
        tooltip:{ ...chartDefaults().plugins.tooltip, callbacks:{ title: i => lc[i[0].dataIndex].name } }
      },
      scales:{
        x:{grid:{color:'#2A2A38'},ticks:{color:'#55556A',maxRotation:30,font:{size:11}}},
        y:{grid:{color:'#2A2A38'},ticks:{color:'#55556A'}}
      }
    }
  });
}

/* ── BUILD CHART: CPL COMPARISON ────────────────────────────── */
function buildChartCPLComparison() {
  destroyChart('cpl-comparison');
  const lc = D.campaigns.filter(c => c.cpl != null);
  const ctx = $('chart-cpl-comparison');
  if (!ctx) return;
  chartInstances['cpl-comparison'] = new Chart(ctx.getContext('2d'), {
    type:'bar',
    data: {
      labels: lc.map(c => fmt.truncate(c.shortName,14)),
      datasets: [{
        data: lc.map(c=>c.cpl),
        backgroundColor: lc.map(c => c.cpl < 5 ? 'rgba(16,185,129,0.7)' : c.cpl < 15 ? 'rgba(245,158,11,0.7)' : 'rgba(239,68,68,0.7)'),
        borderRadius:6, borderSkipped:false
      }]
    },
    options: {
      ...chartDefaults(),
      plugins:{
        ...chartDefaults().plugins,
        tooltip:{...chartDefaults().plugins.tooltip, callbacks:{
          title: i => lc[i[0].dataIndex].name,
          label: i => `$${i.raw.toFixed(2)} per result`
        }}
      },
      scales:{
        x:{grid:{color:'#2A2A38'},ticks:{color:'#55556A',maxRotation:30,font:{size:11}}},
        y:{grid:{color:'#2A2A38'},ticks:{color:'#55556A', callback: v => '$'+v}}
      }
    }
  });
}

/* ── BUILD CHART: REACH BY CAMPAIGN ──────────────────────────── */
function buildChartReachByCampaign() {
  destroyChart('reach-by-campaign');
  const ac = D.campaigns.filter(c=>c.type==='awareness'||c.type==='traffic').sort((a,b)=>b.reach-a.reach);
  const ctx = $('chart-reach-by-campaign');
  if (!ctx) return;
  chartInstances['reach-by-campaign'] = new Chart(ctx.getContext('2d'), {
    type:'bar',
    data:{
      labels: ac.map(c=>fmt.truncate(c.shortName,14)),
      datasets:[{
        data: ac.map(c=>c.reach),
        backgroundColor:'rgba(79,110,247,0.7)',
        borderRadius:6, borderSkipped:false
      }]
    },
    options:{
      ...chartDefaults(),
      plugins:{...chartDefaults().plugins, tooltip:{...chartDefaults().plugins.tooltip, callbacks:{
        title: i=>ac[i[0].dataIndex].name, label: i=>i.raw.toLocaleString('en-AU')+' reach'
      }}},
      scales:{
        x:{grid:{color:'#2A2A38'},ticks:{color:'#55556A',maxRotation:45,font:{size:10}}},
        y:{grid:{color:'#2A2A38'},ticks:{color:'#55556A'}}
      }
    }
  });
}

/* ── BUILD CHART: CPM BY CAMPAIGN ───────────────────────────── */
function buildChartCPMByCampaign() {
  destroyChart('cpm-by-campaign');
  const sorted = [...D.campaigns].sort((a,b)=>b.cpm-a.cpm);
  const ctx = $('chart-cpm-by-campaign');
  if (!ctx) return;
  chartInstances['cpm-by-campaign'] = new Chart(ctx.getContext('2d'), {
    type:'bar',
    data:{
      labels: sorted.map(c=>fmt.truncate(c.shortName,12)),
      datasets:[{
        data: sorted.map(c=>c.cpm),
        backgroundColor: sorted.map(c=>c.cpm>D.weekly.current.cpm*3?'rgba(239,68,68,0.7)':c.cpm>D.weekly.current.cpm*1.5?'rgba(245,158,11,0.7)':'rgba(79,110,247,0.7)'),
        borderRadius:4, borderSkipped:false
      }]
    },
    options:{
      ...chartDefaults(),
      plugins:{...chartDefaults().plugins, tooltip:{...chartDefaults().plugins.tooltip, callbacks:{
        title: i=>sorted[i[0].dataIndex].name, label: i=>'$'+i.raw.toFixed(2)+' CPM'
      }}},
      scales:{
        x:{grid:{color:'#2A2A38'},ticks:{color:'#55556A',maxRotation:45,font:{size:9}}},
        y:{grid:{color:'#2A2A38'},ticks:{color:'#55556A', callback:v=>'$'+v}}
      }
    }
  });
}

/* ── BUILD CHART: REFERRERS ──────────────────────────────────── */
function buildChartReferrers() {
  destroyChart('referrers');
  const ctx = $('chart-referrers');
  if (!ctx) return;
  const refs = D.clarity.referrers.slice(0,6);
  chartInstances['referrers'] = new Chart(ctx.getContext('2d'), {
    type:'bar',
    data:{
      labels: refs.map(r=>r.source),
      datasets:[{
        data: refs.map(r=>r.sessions),
        backgroundColor:['rgba(24,119,242,0.8)','rgba(225,48,108,0.8)','rgba(0,196,180,0.6)','rgba(24,119,242,0.5)','rgba(0,196,180,0.4)','rgba(14,165,233,0.6)'],
        borderRadius:6, borderSkipped:false
      }]
    },
    options:{
      ...chartDefaults(),
      plugins:{...chartDefaults().plugins, tooltip:{...chartDefaults().plugins.tooltip, callbacks:{
        label: i=>i.raw.toLocaleString('en-AU')+' sessions'
      }}},
      scales:{
        x:{grid:{color:'#2A2A38'},ticks:{color:'#55556A',font:{size:10},maxRotation:30}},
        y:{grid:{color:'#2A2A38'},ticks:{color:'#55556A'}}
      }
    }
  });
}

/* ── BUILD CHART: BROWSERS ───────────────────────────────────── */
function buildChartBrowsers() {
  destroyChart('browsers');
  const ctx = $('chart-browsers');
  if (!ctx) return;
  const browsers = D.clarity.browsers;
  chartInstances['browsers'] = new Chart(ctx.getContext('2d'), {
    type:'doughnut',
    data:{
      labels: browsers.map(b=>b.name),
      datasets:[{
        data: browsers.map(b=>b.pct),
        backgroundColor:['#24B0DA','#E13B87','#A1A1AA','#4F6EF7','#888','#10B981'],
        borderColor:'#18181F', borderWidth:3
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, animation:{duration:600}, cutout:'60%',
      plugins:{
        legend:{display:true, position:'right', labels:{color:'#8A8A9A',padding:10,font:{size:11}}},
        tooltip:{...chartDefaults().plugins.tooltip, callbacks:{ label: i=>i.raw.toFixed(2)+'%' }}
      }
    }
  });
}

/* ── BUILD CHART: SCROLL DISTRIBUTION ───────────────────────── */
function buildChartScrollDist() {
  destroyChart('scroll-dist');
  const ctx = $('chart-scroll-dist');
  if (!ctx) return;
  const dist = D.clarity.heatmap.scrollDistribution;
  chartInstances['scroll-dist'] = new Chart(ctx.getContext('2d'), {
    type:'line',
    data:{
      labels: dist.map(d=>d.depthPct+'%'),
      datasets:[{
        data: dist.map(d=>d.userPct),
        borderColor:'var(--accent-clarity)', backgroundColor:'rgba(0,196,180,0.1)',
        fill:true, tension:0.4, pointRadius:3, pointBackgroundColor:'var(--accent-clarity)'
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, animation:{duration:600},
      plugins:{
        legend:{display:false},
        tooltip:{...chartDefaults().plugins.tooltip, callbacks:{
          label: i=>`${i.raw}% of users reached this depth`
        }}
      },
      scales:{
        x:{grid:{color:'#2A2A38'},ticks:{color:'#55556A',font:{size:9}}},
        y:{grid:{color:'#2A2A38'},ticks:{color:'#55556A',callback:v=>v+'%'},min:0,max:100}
      }
    }
  });
}

/* ── BUILD CHART: CLICK TYPES ────────────────────────────────── */
function buildChartClickTypes() {
  destroyChart('click-types');
  const ctx = $('chart-click-types');
  if (!ctx) return;
  const agg = D.clarity.aggregate.current;
  const totalClicks = D.clarity.heatmap.totalTaps;
  const normalClicks = totalClicks - agg.deadClicks - agg.rageClicks;
  chartInstances['click-types'] = new Chart(ctx.getContext('2d'), {
    type:'doughnut',
    data:{
      labels:['Normal Clicks','Dead Clicks','Rage Clicks'],
      datasets:[{
        data:[normalClicks, agg.deadClicks, agg.rageClicks],
        backgroundColor:['rgba(79,110,247,0.8)','rgba(245,158,11,0.8)','rgba(239,68,68,0.8)'],
        borderColor:'#18181F', borderWidth:3
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, animation:{duration:600}, cutout:'60%',
      plugins:{
        legend:{display:true, position:'right', labels:{color:'#8A8A9A',padding:10,font:{size:11}}},
        tooltip:{...chartDefaults().plugins.tooltip, callbacks:{ label: i=>i.raw+' ('+((i.raw/totalClicks)*100).toFixed(1)+'%)' }}
      }
    }
  });
}

/* ── BUILD CHART: SMART EVENTS ───────────────────────────────── */
function buildChartSmartEvents() {
  destroyChart('smart-events');
  const ctx = $('chart-smart-events');
  if (!ctx) return;
  chartInstances['smart-events'] = new Chart(ctx.getContext('2d'), {
    type:'bar',
    data:{
      labels:['Sign Up','Outbound Click','Submit Form','Subscribe','Play'],
      datasets:[{
        data:[628,130,44,8,6],
        backgroundColor:['rgba(0,196,180,0.7)','rgba(79,110,247,0.7)','rgba(16,185,129,0.7)','rgba(245,158,11,0.7)','rgba(139,92,246,0.7)'],
        borderRadius:6, borderSkipped:false
      }]
    },
    options:{
      ...chartDefaults(),
      plugins:{...chartDefaults().plugins, tooltip:{...chartDefaults().plugins.tooltip}},
      scales:{
        x:{grid:{display:false},ticks:{color:'#55556A',font:{size:11}}},
        y:{grid:{color:'#2A2A38'},ticks:{color:'#55556A'}}
      }
    }
  });
}

/* ── BUILD CLARITY QUICK-GLANCE ─────────────────────────────── */
function buildClarityQuickGlance() {
  const section = $('clarity-quickglance-section');
  if (!section) return;

  const sectionHeading = document.createElement('div');
  sectionHeading.className = 'section-heading';
  sectionHeading.innerHTML = '<h2>🖱️ Landing Page — Clarity Quick-Glance</h2>';
  section.appendChild(sectionHeading);

  if (!D.clarity.connected) {
    section.innerHTML += `<div class="clarity-quickglance"><div class="clarity-placeholder-card">
      🔗 <strong>Connect Microsoft Clarity</strong><br><br>
      Add landing page heatmap and behaviour data to unlock a deeper view of how paid traffic engages with thatsmining.com.au.
    </div></div>`;
    return;
  }

  const agg = D.clarity.aggregate.current;
  const grid = document.createElement('div');
  grid.className = 'clarity-quickglance';

  // Card A: Sessions
  grid.innerHTML += `
    <div class="clarity-card" style="animation-delay:120ms">
      <div class="kpi-label">SESSIONS THIS WEEK</div>
      <div class="kpi-value teal" id="qs-sessions">0</div>
      <div class="kpi-comparison">thatsmining.com.au · ${D.clarity.dateRange}</div>
      <div class="kpi-secondary">${fmt.num(agg.uniqueUsers)} unique users · ${fmt.num(agg.newUserSessions)} new</div>
      ${buildInsightAccordion(D.clarityInsights.sessionInsight)}
    </div>`;

  // Card B: Scroll Depth with radial ring
  grid.innerHTML += `
    <div class="clarity-card" style="animation-delay:200ms">
      <div class="kpi-label">AVG SCROLL DEPTH</div>
      <div class="clarity-radial">
        <svg class="radial-svg" id="radial-scroll" width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="34" fill="none" stroke="#2A2A38" stroke-width="6"/>
          <circle cx="40" cy="40" r="34" fill="none" stroke="#4F6EF7" stroke-width="6"
            stroke-dasharray="${2*Math.PI*34}" stroke-dashoffset="${2*Math.PI*34}"
            stroke-linecap="round" transform="rotate(-90 40 40)"
            id="radial-scroll-circle"/>
          <text x="40" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="#F0F0F5" id="radial-scroll-text">0%</text>
        </svg>
        <div>
          <div class="kpi-value blue" style="font-size:20px">${agg.scrollDepthAvg}%</div>
          <div style="font-size:11px;color:var(--text-muted)">Content consumption indicator</div>
          <div style="margin-top:6px;font-size:11px;color:var(--warning)">⚠️ 50% of users exit at 27% depth</div>
        </div>
      </div>
      ${buildInsightAccordion(D.clarityInsights.scrollInsight)}
    </div>`;

  // Card C: Behaviour Signals
  const rageOk = agg.rageClickRate < 5;
  const deadOk = agg.deadClickRate < 10;
  const qbOk   = agg.quickBackRate < 40;
  const borderCol = (!rageOk || !qbOk) ? 'var(--danger)' : (!deadOk ? 'var(--warning)' : 'var(--success)');
  grid.innerHTML += `
    <div class="clarity-card" style="animation-delay:280ms;border-left-color:${borderCol}">
      <div class="kpi-label">BEHAVIOUR SIGNALS</div>
      <div style="display:flex;flex-direction:column;gap:10px;margin:10px 0">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:12px">😡 Rage Clicks</span>
          <span style="font-size:14px;font-weight:700;color:${rageOk?'var(--success)':'var(--danger)'}" id="qs-rage">0</span>
          <span class="kpi-delta ${rageOk?'up':'down'}" style="font-size:10px">${agg.rageClickRate}% of sessions</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:12px">💀 Dead Clicks</span>
          <span style="font-size:14px;font-weight:700;color:${deadOk?'var(--text-primary)':'var(--warning)'}" id="qs-dead">0</span>
          <span class="kpi-delta neutral" style="font-size:10px">${agg.deadClickRate}% of sessions</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:12px">⚡ Quick Backs</span>
          <span style="font-size:14px;font-weight:700;color:${qbOk?'var(--success)':'var(--warning)'}" id="qs-qb">0</span>
          <span class="kpi-delta ${qbOk?'up':'neutral'}" style="font-size:10px">${agg.quickBackRate}% of sessions</span>
        </div>
      </div>
      <div style="font-size:10px;color:var(--text-muted);border-top:1px solid var(--border);padding-top:8px">Lower is better for all three signals</div>
      ${buildInsightAccordion(D.clarityInsights.behaviourInsight)}
    </div>`;

  section.appendChild(grid);

  // Animate radial and count-ups
  setTimeout(() => {
    const circle = $('radial-scroll-circle');
    const textEl = $('radial-scroll-text');
    if (circle) {
      const target = D.clarity.aggregate.current.scrollDepthAvg;
      const circumference = 2 * Math.PI * 34;
      const offset = circumference - (target / 100) * circumference;
      circle.style.transition = 'stroke-dashoffset 0.8s ease';
      circle.style.strokeDashoffset = offset;
      let i = 0;
      const tick = setInterval(() => {
        i = Math.min(i + 1, target);
        if (textEl) textEl.textContent = i + '%';
        if (i >= target) clearInterval(tick);
      }, 800 / target);
    }
    countUp($('qs-sessions'), D.clarity.aggregate.current.sessions, 800);
    countUp($('qs-rage'), D.clarity.aggregate.current.rageClicks, 600);
    countUp($('qs-dead'), D.clarity.aggregate.current.deadClicks, 600);
    countUp($('qs-qb'), D.clarity.aggregate.current.quickBacks, 600);
  }, 400);
}

/* ── BUILD CLARITY SECTION ───────────────────────────────────── */
function buildClaritySection() {
  // Summary card
  const titleEl = $('clarity-summary-title');
  titleEl.textContent = `Landing Page Behaviour — ${D.meta.currentWeek}`;
  fadeSlideUp($('clarity-summary-body'), D.clarityInsights.summary, 300);
  setTimeout(() => {
    buildSummaryPills('clarity-summary-pills', [
      { label:'Sessions', val: fmt.num(D.clarity.aggregate.current.sessions), cls:'teal' },
      { label:'Avg Scroll', val: D.clarity.aggregate.current.scrollDepthAvg+'%', cls:'blue' },
      { label:'Rage Clicks', val: D.clarity.aggregate.current.rageClicks, cls:'green' },
      { label:'Quick Backs', val: D.clarity.aggregate.current.quickBacks, cls:'amber' }
    ]);
  }, 900);

  // 7B: Clarity KPI Cards
  const agg = D.clarity.aggregate.current;
  const kpiGrid = $('clarity-kpi-grid');
  const clarityKpis = [
    { label:'Sessions', val:agg.sessions, prefix:'', suffix:'', decimals:0, insight:D.clarityInsights.sessionInsight },
    { label:'Avg Scroll Depth', val:agg.scrollDepthAvg, prefix:'', suffix:'%', decimals:1, insight:D.clarityInsights.scrollInsight },
    { label:'Avg Active Time', val:agg.activeTimeAvg, prefix:'', suffix:'s', decimals:0, insight:'Visitors spend an average of 16 active seconds on the page. Active time measures only the moments when the user is actually engaging with the browser window, making it a more meaningful signal than total time on page.' },
    { label:'Sign-Up Events', val:agg.signUpEvents, prefix:'', suffix:'', decimals:0, insight:'628 sign-up events were tracked this week — this represents users who clicked on a registration element. This is the campaign\'s primary conversion goal and represents a 2.99% sign-up event rate across total sessions.' }
  ];
  kpiGrid.innerHTML = '';
  clarityKpis.forEach((kpi, i) => {
    const div = document.createElement('div');
    div.className = 'clarity-card';
    div.style.animationDelay = `${i*60}ms`;
    div.innerHTML = `
      <div class="kpi-label">${kpi.label}</div>
      <div class="kpi-value teal" id="ck-${i}">0</div>
      <div class="kpi-comparison">Apr 23–29, 2026 · thatsmining.com.au</div>
      <div class="kpi-secondary">No prior period comparison available</div>
      ${buildInsightAccordion(kpi.insight)}
    `;
    kpiGrid.appendChild(div);
    setTimeout(() => countUp($(`ck-${i}`), kpi.val, 800, kpi.prefix, kpi.suffix, kpi.decimals), 200 + i*80);
  });

  // 7C: Behaviour Signals
  buildBehaviourCard();

  // 7D: Page breakdown
  buildPageBreakdown();

  // Performance
  buildPerfCard();

  // 7F: Clarity Recommendations
  buildClarityRecommendations();
}

/* ── BUILD BEHAVIOUR CARD ────────────────────────────────────── */
function buildBehaviourCard() {
  const agg = D.clarity.aggregate.current;
  const cols = $('behaviour-cols');
  const signals = [
    {
      icon:'😡', label:'Rage Clicks', val:agg.rageClicks, rate:agg.rageClickRate,
      ok: agg.rageClickRate < 5,
      desc:'Users clicking the same element rapidly — often indicates a broken button or non-interactive element. At 0.08% this is exceptionally healthy.',
      level:'good'
    },
    {
      icon:'💀', label:'Dead Clicks', val:agg.deadClicks, rate:agg.deadClickRate,
      ok: agg.deadClickRate < 10,
      desc:'Clicks on non-interactive elements — reveals UI elements that look clickable but aren\'t. Intro text is the primary source of dead clicks on this page.',
      level:'warning'
    },
    {
      icon:'⚡', label:'Quick Backs', val:agg.quickBacks, rate:agg.quickBackRate,
      ok: agg.quickBackRate < 40,
      desc:'Visitors who left within ~4 seconds. At 1.99%, this is well within acceptable range, confirming strong ad-to-page message alignment.',
      level:'good'
    }
  ];
  cols.innerHTML = signals.map(s => `
    <div class="behaviour-col">
      <div style="font-size:28px">${s.icon}</div>
      <div class="behaviour-value ${s.level}" id="bv-${s.label.replace(/\s/g,'')}">${s.val}</div>
      <div class="behaviour-label">${s.label}</div>
      <div class="behaviour-rate">${s.rate}% of sessions</div>
      <div class="behaviour-desc">${s.desc}</div>
    </div>`).join('');
  $('behaviour-footer').textContent = D.clarityInsights.behaviourInsight;

  signals.forEach(s => {
    setTimeout(() => {
      const el = $(`bv-${s.label.replace(/\s/g,'')}`);
      if (el) countUp(el, s.val, 700);
    }, 400);
  });
}

/* ── BUILD PAGE BREAKDOWN ────────────────────────────────────── */
function buildPageBreakdown() {
  const section = $('page-breakdown-section');
  if (!section) return;
  const pages = D.clarity.pages;

  let html = `<div class="page-breakdown-card">
    <h3 class="chart-title" style="margin-bottom:16px">📄 Page-by-Page Sessions</h3>
    <div class="table-wrapper"><table class="data-table" style="min-width:600px">
      <thead><tr>
        <th>Page</th><th>Sessions</th><th>Scroll Depth</th><th>Dead Clicks</th><th>Rage Clicks</th><th>Quick Backs</th><th>JS Errors</th>
      </tr></thead>
      <tbody>`;

  pages.forEach((p, i) => {
    const c = p.current;
    html += `<tr style="animation-delay:${i*40}ms">
      <td><a href="${p.url}" target="_blank" style="color:var(--accent-clarity)">${p.label}</a><div style="font-size:10px;color:var(--text-muted)">${p.url}</div></td>
      <td>${fmt.num(c.sessions)}</td>
      <td>${c.scrollDepthAvg != null ? c.scrollDepthAvg.toFixed(1)+'%' : '—'}</td>
      <td style="${c.deadClickRate>10?'color:var(--warning)':''}">${c.deadClicks != null ? c.deadClicks+' ('+c.deadClickRate+'%)' : '—'}</td>
      <td style="${c.rageClickRate>5?'color:var(--danger)':''}">${c.rageClicks != null ? c.rageClicks+' ('+c.rageClickRate+'%)' : '—'}</td>
      <td style="${c.quickBackRate>40?'color:var(--warning)':''}">${c.quickBacks != null ? c.quickBacks+' ('+c.quickBackRate+'%)' : '—'}</td>
      <td style="${c.jsErrors>0?'color:var(--danger)':''}">${c.jsErrors != null ? c.jsErrors : '—'}</td>
    </tr>`;
  });

  html += `</tbody></table></div></div>`;
  section.innerHTML = html;
}

/* ── BUILD PERF CARD ─────────────────────────────────────────── */
function buildPerfCard() {
  const agg = D.clarity.aggregate.current;
  const metrics = [
    { label:'Performance Score', val: agg.performanceScore.toFixed(1), suffix:'', level: agg.performanceScore>=90?'good':agg.performanceScore>=70?'warning':'danger', status: agg.performanceScore>=90?'Good':'Needs Work' },
    { label:'LCP', val: agg.performanceLCP.toFixed(3), suffix:'s', level: agg.performanceLCP<=2.5?'good':agg.performanceLCP<=4?'warning':'danger', status: agg.performanceLCP<=2.5?'Good':'Needs Review' },
    { label:'INP', val: agg.performanceINP, suffix:'ms', level: agg.performanceINP<=200?'good':agg.performanceINP<=500?'warning':'danger', status: agg.performanceINP<=200?'Good':'Needs Review' },
    { label:'CLS', val: agg.performanceCLS.toFixed(2), suffix:'', level: agg.performanceCLS<=0.1?'good':agg.performanceCLS<=0.25?'warning':'danger', status: agg.performanceCLS<=0.1?'Good':'⚠️ Fix Required' }
  ];
  $('perf-cols').innerHTML = metrics.map(m => `
    <div class="perf-metric">
      <div class="perf-metric-label">${m.label}</div>
      <div class="perf-metric-value ${m.level}">${m.val}${m.suffix}</div>
      <div class="perf-metric-status ${m.level}">${m.status}</div>
    </div>`).join('');
}

/* ── BUILD CLARITY RECOMMENDATIONS ──────────────────────────── */
function buildClarityRecommendations() {
  const container = $('clarity-recommendations');
  if (!container) return;
  const clarityRecs = D.recommendations.filter(r => r.source === 'Microsoft Clarity' || r.source === 'Combined');
  if (clarityRecs.length === 0) {
    container.innerHTML = `<div class="clarity-card" style="text-align:center;padding:24px">
      ✅ No critical landing page issues detected this week.</div>`;
    return;
  }
  container.innerHTML = `<div id="clarity-rec-list" style="display:flex;flex-direction:column;gap:10px"></div>`;
  const list = $('clarity-rec-list');
  clarityRecs.forEach(r => {
    const srcClass = r.source==='Combined'?'chip-source-combined':'chip-source-clarity';
    const srcLabel = r.source==='Combined'?'🔗 Combined':'📊 Clarity';
    list.innerHTML += `<div class="rec-card">
      <div class="rec-number">${r.priority}</div>
      <div class="rec-content">
        <div class="rec-header">
          <span class="rec-title">${r.title}</span>
          <span class="rec-chip ${srcClass}">${srcLabel}</span>
          <span class="rec-chip chip-effort-${r.effort.toLowerCase()}">Effort: ${r.effort}</span>
          <span class="rec-chip chip-impact-${r.impact.toLowerCase()}">Impact: ${r.impact}</span>
        </div>
        <p class="rec-description">${r.description}</p>
      </div>
    </div>`;
  });
}

/* ── BUILD ALERTS ────────────────────────────────────────────── */
function buildAlerts() {
  const grid = $('alerts-grid');
  if (!grid) return;
  grid.innerHTML = '';
  D.alerts.forEach(a => {
    const srcBadgeCls = a.source === 'Microsoft Clarity' ? 'clarity' : 'fb';
    const cardTypeCls = `alert-card--${a.type}`;
    grid.innerHTML += `
      <div class="alert-card ${cardTypeCls}" data-source="${a.source}">
        <div class="alert-icon">${a.icon}</div>
        <div class="alert-body">
          <div class="alert-header">
            <span class="alert-title">${a.title}</span>
            <span class="alert-source-badge ${srcBadgeCls}">${a.source}</span>
          </div>
          <div class="alert-message">${a.message}</div>
          <div class="alert-action">→ ${a.action}</div>
        </div>
      </div>`;
  });
}

/* ── BUILD RECOMMENDATIONS ───────────────────────────────────── */
function buildRecommendations() {
  const container = $('recommendations-list');
  if (!container) return;
  container.innerHTML = '';
  D.recommendations.forEach(r => {
    const srcClass = r.source==='Combined'?'chip-source-combined':r.source==='Microsoft Clarity'?'chip-source-clarity':'chip-source-fb';
    const srcLabel = r.source==='Combined'?'🔗 Combined':r.source==='Microsoft Clarity'?'📊 Clarity':'📘 Facebook Ads';
    container.innerHTML += `
      <div class="rec-card">
        <div class="rec-number">${r.priority}</div>
        <div class="rec-content">
          <div class="rec-header">
            <span class="rec-title">${r.title}</span>
            <span class="rec-chip ${srcClass}">${srcLabel}</span>
            <span class="rec-chip chip-effort-${r.effort.toLowerCase()}">Effort: ${r.effort}</span>
            <span class="rec-chip chip-impact-${r.impact.toLowerCase()}">Impact: ${r.impact}</span>
          </div>
          <p class="rec-description">${r.description}</p>
        </div>
      </div>`;
  });
}

/* ── BUILD LEAD GEN SECTION ──────────────────────────────────── */
function buildLeadGenSection() {
  const leadCampaigns = D.campaigns.filter(c=>c.type==='lead_gen'||c.type==='conversion');
  const totalLeads = leadCampaigns.reduce((s,c)=>s+c.results,0);
  const totalSpend = leadCampaigns.reduce((s,c)=>s+c.spend,0);
  const avgCPL = totalSpend / totalLeads;

  const kpiGrid = $('leadgen-kpi-grid');
  if (!kpiGrid) return;
  const kpis = [
    { label:'Total Results', val:totalLeads, prefix:'', suffix:'', decimals:0 },
    { label:'Total Spend', val:totalSpend, prefix:'$', suffix:'', decimals:2 },
    { label:'Weighted CPL', val:avgCPL, prefix:'$', suffix:'', decimals:2 },
    { label:'Active Campaigns', val:leadCampaigns.filter(c=>c.status==='active').length, prefix:'', suffix:'', decimals:0 }
  ];
  kpiGrid.innerHTML = '';
  kpis.forEach((k,i) => {
    const div = document.createElement('div');
    div.className = 'kpi-card';
    div.style.animationDelay = `${i*60}ms`;
    div.innerHTML = `
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value" id="lgk-${i}">0</div>
      <div class="kpi-comparison">Lead gen + conversion campaigns</div>`;
    kpiGrid.appendChild(div);
    setTimeout(() => countUp($(`lgk-${i}`), k.val, 800, k.prefix, k.suffix, k.decimals), 200+i*80);
  });

  buildCampaignCards('leadgen-grid', leadCampaigns);
}

/* ── BUILD AWARENESS SECTION ─────────────────────────────────── */
function buildAwarenessSection() {
  const aCampaigns = D.campaigns.filter(c=>c.type==='awareness');
  const totalImpr = aCampaigns.reduce((s,c)=>s+c.impressions,0);
  const totalSpend = aCampaigns.reduce((s,c)=>s+c.spend,0);
  const avgCPM = totalSpend/totalImpr*1000;

  const kpiGrid = $('awareness-kpi-grid');
  if (!kpiGrid) return;
  const kpis = [
    { label:'Awareness Impressions', val:totalImpr, prefix:'', suffix:'', decimals:0 },
    { label:'Awareness Spend', val:totalSpend, prefix:'$', suffix:'', decimals:2 },
    { label:'Avg Awareness CPM', val:avgCPM, prefix:'$', suffix:'', decimals:2 },
    { label:'Awareness Campaigns', val:aCampaigns.length, prefix:'', suffix:'', decimals:0 }
  ];
  kpiGrid.innerHTML = '';
  kpis.forEach((k,i) => {
    const div = document.createElement('div');
    div.className = 'kpi-card';
    div.style.animationDelay = `${i*60}ms`;
    div.innerHTML = `
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value" id="awk-${i}">0</div>
      <div class="kpi-comparison">Awareness-only campaigns</div>`;
    kpiGrid.appendChild(div);
    setTimeout(() => countUp($(`awk-${i}`), k.val, 800, k.prefix, k.suffix, k.decimals), 200+i*80);
  });

  buildCampaignCards('awareness-grid', aCampaigns);
}

/* ── BUILD CAMPAIGNS TABLE ───────────────────────────────────── */
function buildCampaignsTable() {
  applyFilters();
  renderTable();
  buildCampaignCards('all-campaigns-grid', filteredCampaigns);
}

function applyFilters() {
  const search = $('search-input').value.toLowerCase();
  const typeFilter = $('type-filter').value;
  filteredCampaigns = D.campaigns.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search) || c.shortName.toLowerCase().includes(search);
    const matchType = typeFilter === 'all' || c.type === typeFilter;
    return matchSearch && matchType;
  });
  filteredCampaigns.sort((a,b) => {
    const av = a[tableSortCol] ?? 0;
    const bv = b[tableSortCol] ?? 0;
    return tableSortDir === 'asc' ? av - bv : bv - av;
  });
}

function renderTable() {
  const total = filteredCampaigns.length;
  const totalPages = Math.max(1, Math.ceil(total / TABLE_PAGE_SIZE));
  tableCurrentPage = Math.min(tableCurrentPage, totalPages);
  const start = (tableCurrentPage - 1) * TABLE_PAGE_SIZE;
  const page = filteredCampaigns.slice(start, start + TABLE_PAGE_SIZE);

  $('table-info').textContent = `${total} campaigns · Page ${tableCurrentPage} of ${totalPages}`;

  const tbody = $('campaigns-table-body');
  tbody.innerHTML = '';
  page.forEach((c, i) => {
    const tr = document.createElement('tr');
    tr.style.animationDelay = `${i*20}ms`;

    let claritySignal = '—';
    if (c.clarityFlag) claritySignal = `<span class="clarity-signal signal-info">🖱️ Signal</span>`;
    else if (c.status === 'active') claritySignal = `<span class="clarity-signal signal-ok">✅ OK</span>`;

    tr.innerHTML = `
      <td title="${c.name}">${c.name.length>38?c.name.slice(0,38)+'…':c.name}</td>
      <td><span class="campaign-type-dot ${`dot-${c.type}`}" style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:middle"></span>${c.type.replace('_',' ')}</td>
      <td><span class="status-badge status-${c.status}">${c.status==='recently_completed'?'Completed':c.status.charAt(0).toUpperCase()+c.status.slice(1)}</span></td>
      <td>${fmt.currency(c.spend)}</td>
      <td>${fmt.num(c.impressions)}</td>
      <td>${fmt.num(c.reach)}</td>
      <td>${c.frequency.toFixed(2)}</td>
      <td style="${c.cpm>D.weekly.current.cpm*3?'color:var(--warning)':''}">${fmt.currency(c.cpm)}</td>
      <td>${fmt.num(c.results)}</td>
      <td>${c.cpl != null ? fmt.currency(c.cpl) : '—'}</td>
      <td>${claritySignal}</td>`;
    tbody.appendChild(tr);
  });

  renderTablePagination(totalPages);
  buildCampaignCards('all-campaigns-grid', filteredCampaigns);
}

function renderTablePagination(totalPages) {
  const p = $('table-pagination');
  p.innerHTML = '';
  for (let i=1; i<=totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = `page-btn${i===tableCurrentPage?' active':''}`;
    btn.textContent = i;
    btn.onclick = () => { tableCurrentPage = i; renderTable(); };
    p.appendChild(btn);
  }
}

/* ── BUILD VALIDATION MODAL ──────────────────────────────────── */
function buildValidationModal() {
  const list = $('validation-list');
  if (!list) return;
  list.innerHTML = D.validation.map(v => `
    <div class="validation-row">
      <span class="validation-status">${v.status}</span>
      <div>
        <div class="validation-label">${v.label}</div>
        <div class="validation-detail">${v.detail}</div>
      </div>
    </div>`).join('');
}

/* ════════════════════════════════════════════════════════════
   HEATMAP RENDERER
   ════════════════════════════════════════════════════════════ */
function renderHeatmap(mode = 'all') {
  currentHeatmapMode = mode;
  const hm = D.clarity.heatmap;
  const container = $('heatmap-container');
  if (!container) return;

  const wireCanvas = $('heatmap-wireframe-canvas');
  const heatCanvas = $('heatmap-heat-canvas');
  const w = container.offsetWidth;
  const h = container.offsetHeight;

  wireCanvas.width = w;
  wireCanvas.height = h;
  heatCanvas.width = w;
  heatCanvas.height = h;

  renderWireframe(wireCanvas, w, h);

  if (mode === 'scroll') {
    heatCanvas.style.opacity = '0';
    renderScrollStrip(true);
  } else {
    heatCanvas.style.opacity = '1';
    renderScrollStrip(false);
    renderHeatBlobs(heatCanvas, w, h, hm.zones, mode);
  }

  renderFoldLines(h);
  renderRageRings(hm.zones, w, h, container, mode);
  renderZoneLeaderboard(hm.topZones, hm.zonesAvailable);
  if ($('cta-fold-banner')) {
    $('cta-fold-banner').style.display = hm.ctaBelowFold ? 'block' : 'none';
  }
  if ($('heatmap-insight-text')) {
    $('heatmap-insight-text').textContent = D.clarityInsights.heatmapInsight;
  }
}

function renderWireframe(canvas, w, h) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  const sections = [
    { label:'Header / Nav',       pct: 0.08, color:'#1A1A25' },
    { label:'Hero — Banner Video',pct: 0.22, color:'#16162A' },
    { label:'Intro & Copy',       pct: 0.20, color:'#141420' },
    { label:'Facts & Features',   pct: 0.18, color:'#16162A' },
    { label:'Sign Up Form ↓',     pct: 0.16, color:'#12201A', accent: true },
    { label:'Footer',             pct: 0.16, color:'#141414' }
  ];

  let y = 0;
  sections.forEach(s => {
    const sh = Math.round(s.pct * h);
    ctx.fillStyle = s.color;
    ctx.fillRect(0, y, w, sh);
    ctx.strokeStyle = s.accent ? '#00C4B4' : '#2A2A38';
    ctx.lineWidth = s.accent ? 1.5 : 1;
    if (s.accent) ctx.setLineDash([4, 4]);
    else ctx.setLineDash([]);
    ctx.strokeRect(0.5, y + 0.5, w - 1, sh - 1);

    ctx.font = `500 ${Math.min(11, w*0.03)}px Inter, sans-serif`;
    ctx.fillStyle = s.accent ? '#00C4B4' : '#3A3A50';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(s.label, w/2, y + sh/2);
    y += sh;
  });
}

function renderHeatBlobs(canvas, w, h, zones, mode) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);
  if (!zones || zones.length === 0) return;

  const filtered = mode === 'dead' ? zones.filter(z => z.type === 'dead') : zones;
  const maxClicks = Math.max(...filtered.map(z => z.clicks));

  filtered.forEach((zone, i) => {
    const x = (zone.xPct / 100) * w;
    const y = (zone.yPct / 100) * h;
    const radius = w * 0.08 * (zone.clicks / maxClicks) * 1.5 + w * 0.025;
    const intensity = zone.clickShare / 100;
    const dimmed = mode !== 'all' && zone.type !== mode;

    const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
    let alpha = dimmed ? 0.05 : 1;

    if (zone.type === 'dead') {
      grad.addColorStop(0, `rgba(245,158,11,${0.7*alpha})`);
      grad.addColorStop(0.5, `rgba(245,158,11,${0.3*alpha})`);
      grad.addColorStop(1, `rgba(245,158,11,0)`);
    } else if (zone.type === 'rage') {
      grad.addColorStop(0, `rgba(239,68,68,${0.9*alpha})`);
      grad.addColorStop(0.5, `rgba(239,68,68,${0.4*alpha})`);
      grad.addColorStop(1, `rgba(239,68,68,0)`);
    } else {
      if (intensity > 0.7) {
        grad.addColorStop(0, `rgba(239,68,68,${0.85*alpha})`);
        grad.addColorStop(0.4, `rgba(245,158,11,${0.6*alpha})`);
      } else if (intensity > 0.3) {
        grad.addColorStop(0, `rgba(245,158,11,${0.65*alpha})`);
        grad.addColorStop(0.4, `rgba(79,110,247,${0.45*alpha})`);
      } else {
        grad.addColorStop(0, `rgba(0,196,180,${0.4*alpha})`);
        grad.addColorStop(0.4, `rgba(79,110,247,${0.2*alpha})`);
      }
      grad.addColorStop(1, 'rgba(0,0,0,0)');
    }

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = grad;

    // Animate in with stagger
    setTimeout(() => {
      ctx.fill();
    }, i * 80);
  });
}

function renderScrollStrip(fullWidth = false) {
  const strip = $('heatmap-scroll-strip');
  if (!strip) return;
  strip.style.height = '0%';
  setTimeout(() => { strip.style.height = '100%'; }, 200);
}

function renderFoldLines(h) {
  const fold50 = $('heatmap-fold-50');
  const fold90 = $('heatmap-fold-90');
  const hm = D.clarity.heatmap;
  if (!fold50 || !fold90 || !h) return;
  fold50.style.top = `${hm.foldLine50}%`;
  fold90.style.top = `${hm.foldLine90}%`;

  setTimeout(() => {
    [fold50, fold90].forEach(el => {
      el.style.borderWidth = '0';
      setTimeout(() => { el.style.borderTopWidth = '1px'; }, 50);
    });
  }, 1000);
}

function renderRageRings(zones, w, h, container, mode) {
  const ringsContainer = $('heatmap-rage-rings');
  if (!ringsContainer) return;
  ringsContainer.innerHTML = '';
  if (mode === 'dead' || mode === 'scroll') return;

  const rageZones = zones.filter(z => z.type === 'rage');
  rageZones.forEach(zone => {
    const ring = document.createElement('div');
    ring.className = 'rage-ring';
    ring.style.left = zone.xPct + '%';
    ring.style.top  = zone.yPct + '%';
    ring.style.animationDelay = Math.random() * 0.5 + 's';
    ringsContainer.appendChild(ring);
  });
}

function renderZoneLeaderboard(topZones, zonesAvailable) {
  const list = $('zone-list');
  if (!list || !zonesAvailable) return;
  list.innerHTML = '';
  topZones.forEach((zone, i) => {
    const typeColor = zone.type === 'dead' ? 'zone-bar-dead' : zone.type === 'rage' ? 'zone-bar-rage' : 'zone-bar-click';
    const typeBadge = zone.type === 'dead' ? 'type-dead' : zone.type === 'rage' ? 'type-rage' : 'type-click';
    const isFlagged = zone.type !== 'click';

    const row = document.createElement('div');
    row.className = 'zone-row';
    row.style.animationDelay = `${i * 60 + 300}ms`;
    row.innerHTML = `
      <div class="zone-row-top">
        <span class="zone-rank">#${zone.rank}</span>
        <span class="zone-name">${zone.label}</span>
        <span class="zone-clicks">${zone.clicks} taps</span>
        ${isFlagged ? '<span class="zone-flag-icon">⚠️</span>' : ''}
      </div>
      <div class="zone-bar-track">
        <div class="zone-bar-fill ${typeColor}" data-pct="${zone.clickShare}" style="width:0%"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:2px">
        <span class="zone-badge tooltip-type-badge ${typeBadge}">${zone.type}</span>
        <span style="font-size:10px;color:var(--text-muted)">${zone.clickShare}%</span>
      </div>`;

    row.onclick = () => highlightZone(zone, list);
    list.appendChild(row);

    setTimeout(() => {
      const fill = row.querySelector('.zone-bar-fill');
      if (fill) fill.style.width = zone.clickShare * 3 + '%';
    }, 400 + i * 60);
  });
}

function highlightZone(zone, list) {
  list.querySelectorAll('.zone-row').forEach(r => r.style.background = '');
  event.currentTarget.style.background = 'var(--border-light)';
}

/* ── HEATMAP TOOLTIP ─────────────────────────────────────────── */
function initHeatmapTooltip() {
  const canvas = $('heatmap-heat-canvas');
  const tooltip = $('heatmap-tooltip');
  if (!canvas || !tooltip) return;

  const zones = D.clarity.heatmap.zones;

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;

    let hit = null;
    zones.forEach(zone => {
      const zx = (zone.xPct/100)*w;
      const zy = (zone.yPct/100)*h;
      const dist = Math.sqrt((mx-zx)**2 + (my-zy)**2);
      if (dist < w * 0.1) hit = zone;
    });

    if (hit) {
      const typeBadge = hit.type === 'dead' ? 'type-dead' : hit.type === 'rage' ? 'type-rage' : 'type-click';
      tooltip.innerHTML = `
        <div class="tooltip-label">${hit.label}</div>
        <div class="tooltip-clicks">${hit.clicks} taps · ${hit.clickShare}% of total</div>
        <span class="tooltip-type-badge ${typeBadge}">${hit.type}</span>
        ${hit.isFlagged ? '<div style="color:var(--warning);font-size:10px;margin-top:4px">⚠️ UX friction signal</div>' : ''}`;
      tooltip.style.display = 'block';
      tooltip.style.left = (mx + 12) + 'px';
      tooltip.style.top  = (my + 12) + 'px';
    } else {
      tooltip.style.display = 'none';
    }
  });
  canvas.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; });
}

/* ════════════════════════════════════════════════════════════
   SECTION NAVIGATION
   ════════════════════════════════════════════════════════════ */
const sectionBuilt = {};

function navigateTo(sectionId) {
  $$('.section').forEach(s => s.classList.remove('active'));
  $$('.nav-item').forEach(n => n.classList.remove('active'));

  const target = $(`section-${sectionId}`);
  if (target) target.classList.add('active');

  const navItem = document.querySelector(`[data-section="${sectionId}"]`);
  if (navItem) navItem.classList.add('active');

  const titles = {
    overview:'Overview', 'lead-gen':'Lead Generation', awareness:'Reach & Awareness',
    campaigns:'All Campaigns', clarity:'Landing Page (Clarity)', alerts:'Alerts & Actions', recommendations:'Recommendations'
  };
  $('page-title').textContent = titles[sectionId] || 'Dashboard';

  // Build sections lazily
  if (!sectionBuilt[sectionId]) {
    sectionBuilt[sectionId] = true;
    switch(sectionId) {
      case 'lead-gen':
        buildLeadGenSection();
        setTimeout(() => { buildChartLeadByCampaign(); buildChartCPLComparison(); }, 100);
        break;
      case 'awareness':
        buildAwarenessSection();
        setTimeout(() => { buildChartReachByCampaign(); buildChartCPMByCampaign(); }, 100);
        break;
      case 'campaigns':
        buildCampaignsTable();
        break;
      case 'clarity':
        buildClaritySection();
        setTimeout(() => {
          renderHeatmap('all');
          buildChartScrollDist();
          buildChartClickTypes();
          buildChartSmartEvents();
          buildChartReferrers();
          buildChartBrowsers();
          initHeatmapTooltip();
        }, 200);
        break;
      case 'alerts':
        buildAlerts();
        break;
      case 'recommendations':
        buildRecommendations();
        break;
    }
  }

  // Close mobile sidebar
  $('sidebar').classList.remove('open');
  $('sidebar-overlay').classList.remove('open');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ════════════════════════════════════════════════════════════
   SEARCH & FILTER
   ════════════════════════════════════════════════════════════ */
let searchTimeout;
function onSearch() {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    tableCurrentPage = 1;
    applyFilters();
    renderTable();

    const search = $('search-input').value.toLowerCase();
    $$('.searchable-item').forEach(el => {
      const name = el.getAttribute('data-name') || '';
      el.style.display = !search || name.includes(search) ? '' : 'none';
    });
  }, 120);
}

function onTypeFilter() {
  tableCurrentPage = 1;
  applyFilters();
  renderTable();
  const type = $('type-filter').value;
  $$('.searchable-item').forEach(el => {
    el.style.display = type === 'all' || el.getAttribute('data-type') === type ? '' : 'none';
  });
}

/* ── TABLE SORT ──────────────────────────────────────────────── */
function initTableSort() {
  $$('.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.getAttribute('data-col');
      if (tableSortCol === col) {
        tableSortDir = tableSortDir === 'asc' ? 'desc' : 'asc';
      } else {
        tableSortCol = col;
        tableSortDir = 'desc';
      }
      $$('.sortable').forEach(t => { t.classList.remove('sorted-asc','sorted-desc'); });
      th.classList.add(`sorted-${tableSortDir}`);
      applyFilters();
      renderTable();
    });
  });
}

/* ── TOGGLE GROUPS ───────────────────────────────────────────── */
function initToggleGroups() {
  // Campaign metric toggle
  $$('#campaign-metric-toggle .toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#campaign-metric-toggle .toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      buildChartCampaign(btn.dataset.val);
    });
  });

  // Impressions sort toggle
  $$('#impressions-sort-toggle .toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#impressions-sort-toggle .toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      buildChartAllImpressions(btn.dataset.val);
    });
  });

  // Heatmap mode toggle
  $$('#heatmap-mode-toggle .toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#heatmap-mode-toggle .toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderHeatmap(btn.dataset.mode);
    });
  });
}

/* ── MOBILE SIDEBAR ──────────────────────────────────────────── */
function initMobile() {
  $('hamburger').addEventListener('click', () => {
    $('sidebar').classList.toggle('open');
    $('sidebar-overlay').classList.toggle('open');
  });
  $('sidebar-overlay').addEventListener('click', () => {
    $('sidebar').classList.remove('open');
    $('sidebar-overlay').classList.remove('open');
  });
}

/* ── META / HEADER ───────────────────────────────────────────── */
function initMeta() {
  $('week-badge').textContent = `Week: ${D.meta.currentWeek}`;
  $('sidebar-generated').textContent = `Generated: ${new Date(D.meta.generatedAt).toLocaleDateString('en-AU')}`;
  $('alert-badge').textContent = D.alerts.length;
}

/* ════════════════════════════════════════════════════════════
   INIT
   ════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initMeta();
  initMobile();
  initToggleGroups();

  // Build overview on load
  buildKPICards();
  buildWeeklySummary();
  buildSnapshotCards();
  buildReachSummary();
  buildClarityQuickGlance();
  buildValidationModal();

  setTimeout(() => {
    buildChartCampaign('spend');
    buildChartSpendType();
    buildChartAllImpressions('impressions');
  }, 300);

  // Nav
  $$('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(item.dataset.section);
    });
  });

  // Search & filter
  $('search-input').addEventListener('input', onSearch);
  $('type-filter').addEventListener('change', onTypeFilter);

  // Table sort (init but table isn't built yet until campaigns section opens)
  document.addEventListener('click', e => {
    if (e.target.closest('.sortable')) initTableSort();
  });

  // Mark overview built
  sectionBuilt['overview'] = true;
});
