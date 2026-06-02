/* Header.jsx — top bar: brand, nav, network widget, my-status, profile menu */
function Svg({ d, size=18, ...p }){ return <svg width={size} height={size} viewBox="0 0 24 24" dangerouslySetInnerHTML={{__html:d}} {...p}/>; }

function Header({ t, lang, setLang, theme, setTheme, brand, setBrand, myStatus, setMyStatus, accentName }){
  const [menu, setMenu] = React.useState(false);
  const [statusOpen, setStatusOpen] = React.useState(false);
  const NAV = ['record','score','monitor','wallboard'];
  const [active, setActive] = React.useState('monitor');
  const ms = STATUSES.find(s=>s.key===myStatus) || STATUSES[0];

  return (
    <header className="hdr">
      <div className="brand">
        <div className="brand-mark">NOP</div>
        <div>
          <div className="brand-name" contentEditable suppressContentEditableWarning
               onBlur={e=>setBrand(e.target.textContent)}>{brand}</div>
          <div className="brand-sub">{t('brandSub')}</div>
        </div>
      </div>

      <nav className="nav">
        {NAV.map(n=>(
          <a key={n} className={active===n?'on':''} onClick={()=>setActive(n)}>{t('nav_'+n)}</a>
        ))}
      </nav>

      <div className="hdr-spacer"/>

      <div className="net">
        <div className="rate"><span>D 233 Mbps</span><span>U 5.2 Mbps</span></div>
        <div className="ext"><span className="dot"/>3439</div>
        <div className="gear"><Svg d={ICON.gear} size={15}/></div>
      </div>

      {/* my status */}
      <div style={{position:'relative'}}>
        <div className="mystatus" onClick={()=>setStatusOpen(v=>!v)}>
          <span className="lbl">{t('myStatus')}</span>
          <span className="val" style={{color:ms.color}}><span className="d"/>{t('st_'+ms.key)}</span>
          <Svg d={ICON.caret} size={16} style={{color:'var(--ink-3)'}}/>
        </div>
        {statusOpen && <>
          <div className="scrim" onClick={()=>setStatusOpen(false)}/>
          <div className="menu" style={{right:0, minWidth:200, top:46}}>
            {STATUSES.slice(0,8).map(s=>(
              <div key={s.key} className="mi" onClick={()=>{setMyStatus(s.key); setStatusOpen(false);}}>
                <span className="statlbl" style={{color:s.color}}><span className="d"/></span>
                <span style={{color:'var(--ink)'}}>{t('st_'+s.key)}</span>
                {s.key===myStatus && <Svg d={ICON.check} size={15} className="rt" style={{color:'var(--accent)'}}/>}
              </div>
            ))}
          </div>
        </>}
      </div>

      {/* avatar + profile menu */}
      <div style={{position:'relative'}}>
        <div className="avatar" style={{background:'var(--accent)'}} onClick={()=>setMenu(v=>!v)}>รว</div>
        {menu && <>
          <div className="scrim" onClick={()=>setMenu(false)}/>
          <div className="menu">
            <div className="menu-head">
              <div className="avatar" style={{background:'var(--accent)', width:40, height:40}}>รว</div>
              <div>
                <div className="nm">รัชนก วงษ์วิเศษ</div>
                <div className="rl">{t('role')}</div>
              </div>
            </div>
            <div className="mi"><Svg d={ICON.user} size={17}/>{t('profile')}</div>
            <div className="mi"><Svg d={ICON.gear} size={17}/>{t('settings')}</div>
            <div className="mi-sep"/>
            <div className="mi" style={{cursor:'default'}}><Svg d={ICON.globe} size={17}/>{t('language')}</div>
            <div className="seg">
              {[['th','ไทย'],['en','EN'],['zh','中文']].map(([k,l])=>(
                <button key={k} className={lang===k?'on':''} onClick={()=>setLang(k)}>{l}</button>
              ))}
            </div>
            <div className="mi" style={{cursor:'default'}}><Svg d={ICON.palette} size={17}/>{t('theme')}</div>
            <div className="seg">
              {[['light',t('light')],['dark',t('dark')]].map(([k,l])=>(
                <button key={k} className={theme===k?'on':''} onClick={()=>setTheme(k)}>{l}</button>
              ))}
            </div>
            <div className="mi-sep"/>
            <div className="mi" style={{color:'var(--bad)'}}><Svg d={ICON.logout} size={17} style={{color:'var(--bad)'}}/>{t('logout')}</div>
          </div>
        </>}
      </div>
    </header>
  );
}
Object.assign(window, { Header, Svg });
