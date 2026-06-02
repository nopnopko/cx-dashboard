/* QueuePanel.jsx — left lower pane: interaction queue with voice/non-voice queue selection */
function QueuePanel({ t, items }){
  const TABS = [['queue', items.length],['inservice',43],['wait',1],['category',null]];
  const [tab, setTab] = React.useState('queue');
  const [qOpen, setQOpen] = React.useState(false);
  const [chanFilter, setChanFilter] = React.useState(null);

  // queue selection (voice / non-voice groups)
  const voiceQs = ['Voice Inbound','Voice Outbound','สิทธิบัตรทอง','ฉุกเฉิน 1330'];
  const nonVoiceQs = ['LINE OA','Pantip','Traffy Fondue','X / Twitter','Email','Facebook'];
  const [selQ, setSelQ] = React.useState([...voiceQs, ...nonVoiceQs]);
  function toggleQ(q){ setSelQ(s=> s.includes(q)? s.filter(x=>x!==q) : [...s,q]); }

  const shown = items.filter(it=> !chanFilter || it.channel===chanFilter);
  const chans = [...new Set(items.map(i=>i.channel))];

  return (
    <section className="pane" data-screen-label="Queue Panel">
      <div className="pane-tabs">
        {TABS.map(([k,c])=>(
          <div key={k} className={'tab'+(tab===k?' on':'')} onClick={()=>setTab(k)}>
            {t('tab_'+k)}{c!=null && <span className="cnt">{c}</span>}
          </div>
        ))}
        <div className="pane-tools">
          <button className="icon-btn" title="settings"><Svg d={ICON.gear} size={15}/></button>
        </div>
      </div>

      {/* queue selector + channel chips */}
      <div className="pane-sub">
        <div style={{position:'relative'}}>
          <button className="qsel-btn" onClick={()=>setQOpen(v=>!v)}>
            <Svg d={ICON.grid} size={14} style={{color:'var(--accent)'}}/>
            {t('selectQueue')} <span className="cnt">{selQ.length}</span>
            <Svg d={ICON.caret} size={15} style={{color:'var(--ink-3)'}}/>
          </button>
          {qOpen && <>
            <div className="scrim" onClick={()=>setQOpen(false)}/>
            <div className="addpop" style={{top:38, left:0, minWidth:240}}>
              <div className="h">{t('voiceQ')}</div>
              {voiceQs.map(q=> <QRow key={q} q={q} on={selQ.includes(q)} onClick={()=>toggleQ(q)} color="#16a34a"/>)}
              <div className="mi-sep"/>
              <div className="h">{t('nonvoiceQ')}</div>
              {nonVoiceQs.map(q=> <QRow key={q} q={q} on={selQ.includes(q)} onClick={()=>toggleQ(q)} color="#2563eb"/>)}
            </div>
          </>}
        </div>
        <span style={{width:1, height:20, background:'var(--line)'}}/>
        <span className={'chip'+(!chanFilter?' src':'')} onClick={()=>setChanFilter(null)}>{t('allQueues')}<span className="n">{items.length}</span></span>
        {chans.map(c=>(
          <span key={c} className={'chip'+(chanFilter===c?' src':'')} onClick={()=>setChanFilter(chanFilter===c?null:c)}>
            {t('ch_'+c)}<span className="n">{items.filter(i=>i.channel===c).length}</span>
          </span>
        ))}
      </div>

      <div className="pane-body">
        {tab==='category' ? <CategorySummary t={t}/> :
          shown.length===0 ? <div className="empty">{t('empty')}</div> :
          <table className="tbl">
            <thead><tr>
              <th style={{width:50}}>{t('col_action')}</th>
              <th>{t('col_source')}</th>
              <th>{t('col_dir')}</th>
              <th>{t('col_cat')}</th>
              <th>{t('col_ctype')}</th>
              <th>{t('col_wait')}</th>
            </tr></thead>
            <tbody>
              {shown.map(it=>{
                const ch = CHANNELS.find(c=>c.key===it.channel);
                return (
                  <tr key={it.id}>
                    <td><button className="row-act"><Svg d={ICON.dots} size={15}/></button></td>
                    <td>
                      <div className="cellname">
                        <span className="ph" style={{background:ch?.color||'#888', borderRadius:7}}>
                          <svg width="15" height="15" viewBox="0 0 24 24" dangerouslySetInnerHTML={{__html:I[it.channel]}}/>
                        </span>
                        <span className="nm">{it.source}</span>
                      </div>
                    </td>
                    <td><span className={'dirpill '+(it.dir==='inbound'?'in':'out')}>{it.dir==='inbound'?t('inbound'):t('outboundDir')}</span></td>
                    <td>{it.cat}</td>
                    <td style={{color:'var(--ink-2)'}}>{it.ctype}</td>
                    <td><span className="tnum" style={{color:it.wait>60?'var(--bad)':it.wait>30?'var(--warn)':'var(--ink-2)'}}>{fmtwait(it.wait)}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        }
      </div>
    </section>
  );
}
function QRow({ q, on, onClick, color }){
  return (
    <div className="ai" onClick={onClick} style={{gap:10}}>
      <span className={'ck'+(on?' on':'')}><Svg d={ICON.check} size={11}/></span>
      <span className="d" style={{width:8,height:8,borderRadius:99,background:color,display:'inline-block'}}/>
      <span style={{fontSize:13}}>{q}</span>
    </div>
  );
}
function fmtwait(s){ if(!s) return '–'; const m=Math.floor(s/60), ss=s%60; return m? `${m}:${String(ss).padStart(2,'0')}` : s+'s'; }
function CategorySummary({ t }){
  const rows=[['สอบถามสิทธิ',412,68],['ร้องเรียน',58,12],['แจ้งปัญหา',96,9],['สอบถามทั่วไป',233,21],['ติดตามผล',74,5]];
  const max=Math.max(...rows.map(r=>r[1]));
  return (
    <div style={{padding:'14px 16px', display:'flex', flexDirection:'column', gap:14}}>
      {rows.map(([n,v,sla])=>(
        <div key={n}>
          <div style={{display:'flex', justifyContent:'space-between', fontSize:13, marginBottom:5}}>
            <span style={{fontWeight:600}}>{n}</span>
            <span className="tnum" style={{color:'var(--ink-2)'}}>{v} · SLA {sla}%</span>
          </div>
          <div className="cw-bar" style={{height:8}}>
            <i style={{width:(v/max*100)+'%', background:'var(--accent)'}}/>
          </div>
        </div>
      ))}
    </div>
  );
}
Object.assign(window, { QueuePanel });
