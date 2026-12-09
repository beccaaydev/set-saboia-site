const DS = window.SETSaboiaDesignSystem_82c6ab;
const D = window.SET_DATA;

function NavLink({ to, section, children, nav, className, active, onDone }) {
  const href = section ? '#/' + section : to === 'home' ? '#/' : '#/' + to;
  return <a href={href} className={className} aria-current={active ? 'page' : undefined}
    onClick={(e) => { e.preventDefault(); onDone && onDone(); nav(to, section); }}>{children}</a>;
}

const NAV_ITEMS = [
  { to: 'home', section: 'servicos', label: 'Serviços' },
  { to: 'home', section: 'portfolio', label: 'Portfólio' },
  { to: 'sobre', label: 'Sobre nós' },
  { to: 'blog', label: 'Blog' },
  { to: 'home', section: 'contato', label: 'Contato' },
];

function SiteHeader({ page, nav }) {
  const [open, setOpen] = React.useState(false);
  const trigger = React.useRef(null);
  const drawer = React.useRef(null);
  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
    if (open) { const f = drawer.current.querySelector('a,button'); f && f.focus(); }
    const onKey = (e) => {
      if (!open) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        const els = [...drawer.current.querySelectorAll('a,button')];
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const close = () => { setOpen(false); trigger.current && trigger.current.querySelector('button').focus(); };
  return (
    <header className="hdr">
      <a href="#main" className="skip">Pular para o conteúdo</a>
      <div className="hdr-bar"><div className="wrap hdr-bar-in">
        <a href={D.contact.phoneHref}><DS.Icon name="phone" size={11} /> {D.contact.phone}</a>
        <a href={'mailto:' + D.contact.email}><DS.Icon name="envelope" size={11} /> {D.contact.email}</a>
      </div></div>
      <div className="wrap hdr-main">
        <NavLink to="home" nav={nav} className="hdr-logo"><img src="assets/logo-set.png" alt="SET Saboia — página inicial" /></NavLink>
        <nav className="hdr-nav" aria-label="Principal">
          {NAV_ITEMS.map((n) => <NavLink key={n.label} {...n} nav={nav} className="hdr-link" active={!n.section && page === n.to}>{n.label}</NavLink>)}
        </nav>
        <div className="hdr-cta"><DS.Button size="sm" iconRight="arrow-right" onClick={() => nav('home', 'contato')}>Solicitar proposta</DS.Button></div>
        <div className="hdr-burger" ref={trigger}><DS.IconButton icon="bars" label="Abrir menu" variant="outline" aria-expanded={open} aria-controls="drawer" onClick={() => setOpen(true)} /></div>
      </div>
      <div className={'scrim' + (open ? ' on' : '')} onClick={close} aria-hidden="true"></div>
      <div id="drawer" ref={drawer} className={'drawer' + (open ? ' on' : '')} role="dialog" aria-modal="true" aria-label="Menu" inert={open ? undefined : ''}>
        <div className="drawer-top">
          <img src="assets/logo-set.png" alt="SET Saboia" style={{ height: 24 }} />
          <DS.IconButton icon="xmark" label="Fechar menu" onClick={close} />
        </div>
        <nav aria-label="Menu móvel" className="drawer-nav">
          <div className="drawer-group">Nesta página</div>
          {NAV_ITEMS.filter((n) => n.section).map((n) => <NavLink key={n.label} {...n} nav={nav} onDone={() => setOpen(false)} className="drawer-link"><span>{n.label}</span><DS.Icon name="arrow-down" size={12} color="var(--icon-muted)" /></NavLink>)}
          <div className="drawer-group">Páginas</div>
          {NAV_ITEMS.filter((n) => !n.section).map((n) => <NavLink key={n.label} {...n} nav={nav} onDone={() => setOpen(false)} active={page === n.to} className="drawer-link"><span>{n.label}</span><DS.Icon name="arrow-right" size={12} color="var(--icon-muted)" /></NavLink>)}
        </nav>
        <div className="drawer-foot">
          <DS.Button fullWidth iconRight="arrow-right" onClick={() => { setOpen(false); nav('home', 'contato'); }}>Solicitar proposta técnica</DS.Button>
          <a href={D.contact.phoneHref}><DS.Icon name="phone" size={12} /> {D.contact.phone}</a>
          <a href={'mailto:' + D.contact.email}><DS.Icon name="envelope" size={12} /> {D.contact.email}</a>
        </div>
      </div>
    </header>
  );
}

function SiteFooter({ nav }) {
  const c = D.contact;
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div className="ftr-brand">
          <img src="assets/logo-set.png" alt="SET Saboia" style={{ height: 28 }} />
          <p>Projetos de engenharia em BIM, consultoria e gestão de obras.</p>
          <div className="ftr-social">
            {D.contact.social.map((s) => <a key={s.i} href={s.h} target={s.h === '#' ? undefined : '_blank'} rel="noopener" aria-label={s.l} title={s.l} onClick={s.h === '#' ? (e) => e.preventDefault() : undefined}><i className={'fa-brands fa-' + s.i} aria-hidden="true"></i></a>)}
          </div>
        </div>
        <nav aria-label="Soluções" className="ftr-col">
          <h2 className="ftr-h">Soluções</h2>
          {D.services.map((s) => <NavLink key={s.id} to="home" section="servicos" nav={nav}>{s.label}</NavLink>)}
        </nav>
        <nav aria-label="Institucional" className="ftr-col">
          <h2 className="ftr-h">Institucional</h2>
          <NavLink to="sobre" nav={nav}>Sobre nós</NavLink>
          <NavLink to="home" section="portfolio" nav={nav}>Portfólio</NavLink>
          <NavLink to="blog" nav={nav}>Blog técnico</NavLink>
          <NavLink to="home" section="faq" nav={nav}>Perguntas frequentes</NavLink>
        </nav>
        <div className="ftr-col">
          <h2 className="ftr-h">Canais diretos</h2>
          <a href={c.phoneHref}>{c.phone}</a>
          <a href={'mailto:' + c.email}>{c.email}</a>
          <span>WhatsApp {c.whatsapp}</span>
          <span>{c.address}</span>
        </div>
      </div>
      <div className="ftr-legal"><div className="wrap ftr-legal-in">
        <span>© 2026 SET Saboia Engenharia e Tecnologia Ltda. · CNPJ {c.cnpj} · Responsável técnico: {c.rt}, {c.crea}</span>
        <span className="ftr-legal-links"><a href="#" onClick={(e) => e.preventDefault()}>Política de privacidade</a><a href="#" onClick={(e) => e.preventDefault()}>Termos de uso</a></span>
      </div></div>
    </footer>
  );
}

function SecHead({ over, children, lead, light, center }) {
  return (
    <div className={'sec-head' + (center ? ' center' : '')} data-reveal>
      {over ? <div className="over">{over}</div> : null}
      <h2 style={light ? { color: 'var(--set-white)' } : null}>{children}</h2>
      {lead ? <p className="lead" style={light ? { color: 'var(--set-graphite-300)' } : null}>{lead}</p> : null}
    </div>
  );
}

function Slot({ id, ph, shape = 'rect', style, className, src }) {
  return <div className={'slot ' + (className || '')} style={style}><image-slot id={id} shape={shape} placeholder={ph} src={src}></image-slot></div>;
}

function useToast() {
  const [t, setT] = React.useState(null);
  React.useEffect(() => { if (!t) return; const h = setTimeout(() => setT(null), 6000); return () => clearTimeout(h); }, [t]);
  const el = t ? <div className="toast-host" role="status" aria-live="polite"><DS.Toast tone={t.tone || 'success'} title={t.title} message={t.message} onClose={() => setT(null)} /></div> : null;
  return [el, setT];
}

Object.assign(window, { DS, D, NavLink, SiteHeader, SiteFooter, SecHead, Slot, useToast });
