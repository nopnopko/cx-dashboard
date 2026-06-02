/* ChannelWidgets.jsx — draggable, addable/removable realtime channel cards */
function ChannelWidgets({ t, order, setOrder, metrics, density }){
  const [dragKey, setDragKey] = React.useState(null);
  const [overKey, setOverKey] = React.useState(null);
  const [addOpen, setAddOpen] = React.useState(false);

  const visible = order;
  const hidden = CHANNELS.filter(c=>!order.includes(c.key));

  function onDrop(target){
    if(!dragKey || dragKey===target){ setDragKey(null); setOverKey(null); return; }
    const next = [...order];
    const from = next.indexOf(dragKey), to = next.indexOf(target);
    next.splice(from,1); next.splice(to,0,dragKey);
    setOrder(next); setDragKey(null); setOverKey(null);
  }
  function remove(k){ setOrder(order.filter(x=>x!==k)); }
  function add(k){ setOrder([...order, k]); setAddOpen(false); }

  return (
    <div className="chrail-wrap" style={{'--ch-cols': visible.length + (hidden.length?1:0)}}>
      <div className="chrail-head">
        <span className="t">{t('channels')}</span>
        <span className="ln"/>
      </div>
      <div className="chrail">
        {visible.map(key=>{
          const ch = CHANNELS.find(c=>c.key===key);
          const m = metrics[key] || {};
          const hot = m.queue>0;
          return (
            <div key={key}
              className={'cw'+(dragKey===key?' dragging':'')+(overKey===key?' drop-target':'')}
              draggable
              onDragStart={()=>setDragKey(key)}
              onDragEnd={()=>{setDragKey(null);setOverKey(null);}}
              onDragOver={e=>{e.preventDefault(); if(overKey!==key)setOverKey(key);}}
              onDrop={()=>onDrop(key)}>
              <button className="cw-x" onClick={()=>remove(key)} title="remove"><Svg d={ICON.x} size={13}/></button>
              <div className="cw-top">
                <div className="cw-ico" style={{background:ch.color}}>
                  <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{__html:I[key]}}/>
                </div>
                <div>
                  <div className="cw-name">{t('ch_'+key)}</div>
                  <div className="cw-live"><span className="d"/>{t('live')}</div>
                </div>
              </div>

              <div className={'cw-queue'+(hot?' hot':'')} data-tick={m._tick}>
                <span className="n tnum">{m.queue ?? 0}</span>
                <span className="l">{t('queue')}</span>
              </div>

              <div className="cw-grid">
                <Stat k={t('inservice')} v={m.inservice} />
                <Stat k={t('outbound')} v={m.outbound} />
                <Stat k={t('answer')} v={m.answer} sub={pct(m.ansPct)} cls="g" />
                <Stat k={t('abandon')} v={m.abandon} sub={pct(m.abanPct)} cls="r" />
              </div>

              <div className="cw-bar" title={`SLA ${m.sla}%`}>
                <i style={{width:(m.ansPct||0)+'%', background:'var(--ok)'}}/>
                <i style={{width:(m.abanPct||0)+'%', background:'var(--bad)'}}/>
                <i style={{width:(m.overPct||0)+'%', background:'var(--warn)'}}/>
              </div>
              <div style={{display:'flex', justifyContent:'space-between', fontSize:10.5, color:'var(--ink-3)'}}>
                <span>{t('avgwait')} <b className="tnum" style={{color:'var(--ink-2)'}}>{m.avgWait}s</b></span>
                <span>SLA <b className="tnum" style={{color:m.sla>=90?'var(--ok)':'var(--warn)'}}>{m.sla}%</b></span>
              </div>
            </div>
          );
        })}

        {hidden.length>0 && (
          <div style={{position:'relative'}}>
            <button className="cw-add" onClick={()=>setAddOpen(v=>!v)}>
              <Svg d={ICON.plus} size={22}/>
              <span>{t('addWidget')}</span>
            </button>
            {addOpen && <>
              <div className="scrim" onClick={()=>setAddOpen(false)}/>
              <div className="addpop" style={{top:0, left:0}}>
                <div className="h">{t('addChannel')}</div>
                {hidden.map(ch=>(
                  <div key={ch.key} className="ai" onClick={()=>add(ch.key)}>
                    <span className="sw" style={{background:ch.color}}>
                      <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{__html:I[ch.key]}}/>
                    </span>
                    {t('ch_'+ch.key)}
                  </div>
                ))}
              </div>
            </>}
          </div>
        )}
      </div>
    </div>
  );
}
function pct(v){ return v!=null? '('+v.toFixed(1)+'%)' : null; }
function Stat({ k, v, sub, cls }){
  return (
    <div className="cw-st">
      <span className="k">{k}</span>
      <span className={'v tnum '+(cls||'')}>{v ?? 0}{sub && <small> {sub}</small>}</span>
    </div>
  );
}
Object.assign(window, { ChannelWidgets });
