/* AgentPanel.jsx — right lower pane: agent status management with filters + bulk change */
function AgentPanel({ t, agents, setAgents, onToast }){
  const TABS = [['default', agents.length],['super',null],['break',10],['new',null]];
  const [tab, setTab] = React.useState('default');
  const [active, setActive] = React.useState(()=>STATUSES.map(s=>s.key)); // which statuses shown
  const [sel, setSel] = React.useState(new Set());
  const [bulkVal, setBulkVal] = React.useState('available');
  const [search, setSearch] = React.useState('');

  // live counts
  const counts = {}; STATUSES.forEach(s=>counts[s.key]=0);
  agents.forEach(a=>{ if(counts[a.status]!=null) counts[a.status]++; });

  function toggleStatus(k){ setActive(a=> a.includes(k)? a.filter(x=>x!==k) : [...a,k]); }

  let shown = agents.filter(a=> active.includes(a.status));
  if(tab==='break') shown = shown.filter(a=>['lunch','private','unavailable'].includes(a.status));
  if(tab==='new') shown = shown.filter(a=> a.id>16);
  if(search) shown = shown.filter(a=> a.name.includes(search) || String(a.ext).includes(search));

  const allSel = shown.length>0 && shown.every(a=>sel.has(a.id));
  function toggleAll(){ setSel(allSel? new Set() : new Set(shown.map(a=>a.id))); }
  function toggle(id){ setSel(s=>{ const n=new Set(s); n.has(id)?n.delete(id):n.add(id); return n; }); }
  function applyBulk(){
    setAgents(ag=> ag.map(a=> sel.has(a.id)? {...a, status:bulkVal, inTime:0}:a));
    onToast(`${t('bulkDone')} · ${sel.size} ${t('people')}`);
    setSel(new Set());
  }

  return (
    <section className="pane" data-screen-label="Agent Status Management">
      <div className="pane-tabs">
        {TABS.map(([k,c])=>(
          <div key={k} className={'tab'+(tab===k?' on':'')} onClick={()=>setTab(k)}>
            {t('tab_'+k)}{c!=null && <span className="cnt">{c}</span>}
          </div>
        ))}
        <div className="pane-tools">
          <input className="search" placeholder={t('searchAgent')} value={search} onChange={e=>setSearch(e.target.value)}
            style={{border:'1px solid var(--line)', background:'var(--panel-2)', borderRadius:8, padding:'6px 10px', fontSize:12.5, fontFamily:'var(--sans)', color:'var(--ink)', width:130, outline:'none'}}/>
          <button className="icon-btn" title="settings"><Svg d={ICON.gear} size={15}/></button>
        </div>
      </div>

      {/* status filter chips */}
      <div className="statfilters">
        {STATUSES.map(s=>{
          const on = active.includes(s.key);
          return (
            <span key={s.key} className={'sf'+(on?'':' off')} onClick={()=>toggleStatus(s.key)}
              style={{background:on? hexA(s.color,.13):'var(--panel-2)', color:s.color, borderColor:on? hexA(s.color,.4):'transparent'}}>
              {t('st_'+s.key)}<span className="n">{counts[s.key]}</span>
            </span>
          );
        })}
      </div>

      <div className="pane-body">
        {shown.length===0 ? <div className="empty">{t('empty')}</div> :
        <table className="tbl">
          <thead><tr>
            <th style={{width:42}}><span className={'ck'+(allSel?' on':'')} onClick={toggleAll}><Svg d={ICON.check} size={11}/></span></th>
            <th>{t('col_name')}</th>
            <th>{t('col_ext')}</th>
            <th>{t('col_status')}</th>
            <th>{t('col_intime')}</th>
            <th>{t('col_login')}</th>
          </tr></thead>
          <tbody>
            {shown.map(a=>{
              const st = STATUSES.find(s=>s.key===a.status);
              const isSel = sel.has(a.id);
              return (
                <tr key={a.id} className={isSel?'sel':''}>
                  <td><span className={'ck'+(isSel?' on':'')} onClick={()=>toggle(a.id)}><Svg d={ICON.check} size={11}/></span></td>
                  <td>
                    <div className="cellname">
                      <span className="ph" style={{background:av(a.id)}}>{initials(a.name)}</span>
                      <span className="nm">{a.name}</span>
                    </div>
                  </td>
                  <td className="tnum" style={{color:'var(--ink-2)'}}>{a.ext}</td>
                  <td><span className="statlbl" style={{color:st.color}}><span className="d"/>{t('st_'+a.status)}</span></td>
                  <td className="tnum" style={{color:'var(--ink-2)'}}>{fmtdur(a.inTime)}</td>
                  <td className="tnum" style={{color:'var(--ink-3)'}}>{a.login}</td>
                </tr>
              );
            })}
          </tbody>
        </table>}
      </div>

      {/* bulk action bar */}
      {sel.size>0 && (
        <div className="bulkbar">
          <span className="cnt">{t('selected')} {sel.size} {t('people')}</span>
          <span style={{opacity:.85, fontSize:13}}>{t('changeTo')}</span>
          <select value={bulkVal} onChange={e=>setBulkVal(e.target.value)}>
            {STATUSES.map(s=> <option key={s.key} value={s.key}>{t('st_'+s.key)}</option>)}
          </select>
          <button className="b" onClick={applyBulk}>{t('apply')}</button>
          <span className="sp"/>
          <button className="b ghost" onClick={()=>setSel(new Set())}>{t('clear')}</button>
        </div>
      )}
    </section>
  );
}
function fmtdur(s){ const h=Math.floor(s/3600), m=Math.floor(s%3600/60), ss=s%60; return `${String(h).padStart(2,'0')}.${String(m).padStart(2,'0')}.${String(ss).padStart(2,'0')}`; }
function initials(nm){ return nm.trim().slice(0,2); }
const AV_COLORS=['#0e8f7e','#2563eb','#d97706','#7c3aed','#e11d48','#0891b2','#16a34a','#6366f1','#f4511e','#0d9488'];
function av(id){ return AV_COLORS[id % AV_COLORS.length]; }
function hexA(hex,a){ const n=parseInt(hex.slice(1),16); return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; }
Object.assign(window, { AgentPanel });
