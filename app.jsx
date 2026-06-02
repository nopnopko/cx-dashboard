/* app.jsx — shell, realtime engine, persistence, tweaks */
const { useState, useEffect, useRef } = React;
function hexA(hex,a){ const n=parseInt(hex.slice(1),16); return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; }

const ACCENTS = {
  teal:   { c:'#0e8f7e', label:'Teal' },
  blue:   { c:'#2563eb', label:'Blue' },
  indigo: { c:'#4f46e5', label:'Indigo' },
  green:  { c:'#15803d', label:'Green' },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "layout": "balanced",
  "accent": "teal",
  "density": "regular"
}/*EDITMODE-END*/;

const LS = 'nop_console_v1';
function loadPrefs(){ try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch(e){ return {}; } }
function savePrefs(p){ try { localStorage.setItem(LS, JSON.stringify(p)); } catch(e){} }

function App(){
  const saved = useRef(loadPrefs()).current;
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const [lang, setLang]   = useState(saved.lang || 'th');
  const [theme, setTheme] = useState(saved.theme || 'light');
  const [brand, setBrand] = useState(saved.brand || 'Nop Console');
  const [myStatus, setMyStatus] = useState(saved.myStatus || 'available');
  const [order, setOrder] = useState(saved.order || CHANNELS.slice(0,7).map(c=>c.key));

  // translation helper
  const tr = (k)=> (I18N[lang] && I18N[lang][k]) || I18N.th[k] || k;

  // ---- realtime data ----
  const [metrics, setMetrics] = useState(()=>{ const m={}; CHANNELS.forEach(c=>m[c.key]=freshMetrics(c.key)); return m; });
  const [agents, setAgents] = useState(()=> AGENTS.map(a=>({...a})));
  const [items] = useState(()=> QUEUE_ITEMS.map(i=>({...i})));
  const [toast, setToast] = useState(null);

  // tick every second: agent timers
  useEffect(()=>{
    const id = setInterval(()=> setAgents(ag=> ag.map(a=>({...a, inTime:a.inTime+1}))), 1000);
    return ()=>clearInterval(id);
  },[]);

  // tick every ~4s: channel metrics jitter
  useEffect(()=>{
    const id = setInterval(()=>{
      setMetrics(prev=>{
        const next={...prev};
        CHANNELS.forEach(c=>{
          const m={...prev[c.key]};
          const d = Math.random();
          if(d<0.4) m.queue = Math.max(0, m.queue + (Math.random()<0.5?-1:1));
          if(d<0.6) m.inservice = Math.max(0, m.inservice + (Math.random()<0.5?-1:1));
          if(c.key==='voice' || d<0.5) m.answer += Math.floor(Math.random()*3);
          if(d>0.85) m.abandon += 1;
          const tot=(m.answer+m.abandon+m.overflow)||1;
          m.ansPct=m.answer/tot*100; m.abanPct=m.abandon/tot*100; m.overPct=m.overflow/tot*100;
          m.avgWait = Math.max(0, m.avgWait + (Math.random()<0.5?-2:2));
          m._tick = (m._tick||0)+1;
          next[c.key]=m;
        });
        return next;
      });
    }, 4000);
    return ()=>clearInterval(id);
  },[]);

  // persist prefs
  useEffect(()=>{ savePrefs({lang,theme,brand,myStatus,order}); },[lang,theme,brand,myStatus,order]);

  // apply accent + density (theme + accent live on the app root)
  const acc = ACCENTS[t.accent] || ACCENTS.teal;
  const dens = t.density;
  const rowH = dens==='compact'?34: dens==='comfy'?46:40;
  const gap  = dens==='compact'?9: dens==='comfy'?16:12;

  function showToast(msg){ setToast(msg); clearTimeout(showToast._id); showToast._id=setTimeout(()=>setToast(null),2200); }

  const accStyle = {
    '--accent':acc.c,
    '--accent-soft':hexA(acc.c,.12),
    '--accent-line':hexA(acc.c,.38),
    '--row-h':rowH+'px', '--gap':gap+'px',
    '--card-pad': dens==='compact'?'11px':'14px',
  };

  return (
    <div className="app" data-theme={theme} style={accStyle}>
      <Header t={tr} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme}
        brand={brand} setBrand={setBrand} myStatus={myStatus} setMyStatus={setMyStatus}/>

      <div className={'body layout-'+t.layout}>
        <ChannelWidgets t={tr} order={order} setOrder={setOrder} metrics={metrics} density={dens}/>
        <div className="panes">
          <QueuePanel t={tr} items={items}/>
          <AgentPanel t={tr} agents={agents} setAgents={setAgents} onToast={showToast}/>
        </div>
      </div>

      {toast && <div className="toast"><Svg d={ICON.check} size={16} style={{color:'var(--ok)'}}/>{toast}</div>}

      <TweaksPanel>
        <TweakSection label="Layout"/>
        <TweakRadio label="Arrangement" value={t.layout}
          options={['balanced','agents','grid']}
          onChange={v=>setTweak('layout',v)}/>
        <TweakSection label="Appearance"/>
        <TweakColor label="Accent" value={acc.c}
          options={Object.values(ACCENTS).map(a=>a.c)}
          onChange={v=>{ const k=Object.keys(ACCENTS).find(k=>ACCENTS[k].c===v)||'teal'; setTweak('accent',k); }}/>
        <TweakRadio label="Density" value={t.density}
          options={['compact','regular','comfy']}
          onChange={v=>setTweak('density',v)}/>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
