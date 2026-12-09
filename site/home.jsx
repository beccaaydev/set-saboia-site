function Hero({ nav }) {
  return (
    <section className="hero" aria-labelledby="hero-h" data-hero-sec>
      <div className="hero-bg" data-hero-bg>
        <Slot id="home-hero" ph="Foto de obra ou planta industrial" className="hero-img" src="assets/estrutura.webp" />
        <div className="shade shade-b" aria-hidden="true"></div>
        <div className="shade shade-l" aria-hidden="true"></div>
      </div>
      <div className="wrap hero-in" data-hero-content>
        <div className="over hero-over hero-fade">Engenharia e tecnologia integradas</div>
        <h1 id="hero-h">
          <span className="ln"><span className="ln-i">Engenharia de <span className="set-kw">precisão</span></span></span>
          <span className="ln"><span className="ln-i">do modelo à</span></span>
          <span className="ln"><span className="ln-i">entrega técnica</span></span>
        </h1>
        <p className="hero-sub hero-fade">Elaboramos projetos de engenharia em BIM e compatibilizamos todas as disciplinas para minimizar erros e tornar sua obra mais ágil e assertiva.</p>
        <div className="btn-row hero-fade">
          <DS.Button size="lg" iconRight="arrow-right" onClick={() => nav('home', 'contato')}>Solicitar proposta técnica</DS.Button>
          <button type="button" className="ghost-btn" onClick={() => nav('home', 'portfolio')}>Ver projetos <DS.Icon name="arrow-right" size={13} /></button>
        </div>
      </div>
    </section>
  );
}

function Kpis() {
  return (
    <section className="kpis" aria-label="Números da SET Saboia">
      <div className="wrap kpis-in">
        {D.stats.map((s) => (
          <div key={s.l} className="kpi">
            <p className="kpi-v">{/^\d+$/.test(s.v) ? <span data-count={s.v}>{s.v}</span> : <span className="kpi-word">{s.v}</span>}{s.u}</p>
            <p className="kpi-l">{s.l}</p>
          </div>))}
      </div>
    </section>
  );
}

function Swap() {
  const A = (
    <>
      <p className="swap-h">O projeto que a gente encontra.</p>
      <p className="swap-p">Plantas em DWG desatualizadas, cada disciplina desenhada no seu arquivo e interferências que só aparecem quando a obra já começou. Cada correção no canteiro vira retrabalho, atraso e custo.</p>
    </>
  );
  const B = (
    <>
      <p className="swap-h">O projeto que a gente <span className="set-kw">entrega</span>.</p>
      <p className="swap-p">Todas as disciplinas modeladas em Revit e reunidas em um único modelo. As interferências são resolvidas na tela, antes da obra, e a equipe de campo recebe um projeto já compatibilizado.</p>
    </>
  );
  return (
    <section className="swap" data-swap aria-label="Antes e depois do BIM">
      <div className="swap-img"><Slot id="home-encontra" ph="Foto — projeto antes (2D / DWG)" src="assets/projeto-2d.webp" /></div>
      <div className="swap-img swap-img-b" data-swap-img><Slot id="home-entrega" ph="Foto — modelo BIM compatibilizado" src="assets/modelo-bim.webp" /></div>
      <div className="shade shade-flat" aria-hidden="true"></div>
      <div className="shade shade-l" aria-hidden="true"></div>
      <div className="swap-in"><div className="wrap"><div className="swap-stack">
        <div data-swap-a>{A}</div>
        <div className="swap-b" data-swap-b>{B}</div>
      </div></div></div>
    </section>
  );
}

const PF_IMG = ['assets/estrutura.webp', 'assets/obra.webp', 'assets/modelo-bim.webp', 'assets/projeto-cad.webp', 'assets/projeto-2d.webp', 'assets/obra.webp'];

function Portfolio() {
  return (
    <section id="portfolio" className="pf" data-pf aria-labelledby="portfolio-h">
      <div className="pf-track" data-pf-track>
        <div className="pf-intro">
          <p className="rotulo">Portfólio</p>
          <h2 id="portfolio-h">Projetos <span className="set-kw">realizados</span></h2>
          <p className="pf-lead">Obras industriais, comerciais e de infraestrutura, do modelo BIM à entrega técnica.</p>
        </div>
        {D.projects.map((p, i) => {
          const ext = p.area.includes('km');
          return (
            <article key={p.id} className="pf-card">
              <Slot id={'pf-' + p.id} ph={'Foto — ' + p.title} src={PF_IMG[i % PF_IMG.length]} />
              <div className="shade shade-card" aria-hidden="true"></div>
              <div className="pf-body">
                <p className="rotulo rotulo-acc">{p.cat}, {p.loc}</p>
                <p className="pf-metric">{p.area}</p>
                <p className="pf-legend">de {ext ? 'extensão' : 'área'} · {p.time}</p>
                <h3 className="pf-name">{p.title}</h3>
                <p className="pf-text">{p.scope}</p>
              </div>
            </article>);
        })}
      </div>
    </section>
  );
}

const SVC_IMG = { projetos: 'assets/modelo-bim.webp', automacao: 'assets/projeto-cad.webp', gestao: 'assets/obra.webp', laudos: 'assets/projeto-2d.webp' };

function Services({ nav }) {
  const [tab, setTab] = React.useState(D.services[0].id);
  const s = D.services.find((x) => x.id === tab);
  return (
    <section id="servicos" className="sec" aria-labelledby="servicos-h">
      <div className="wrap">
        <div className="split-head">
          <SecHead over="Serviços & soluções"><span id="servicos-h">Quatro frentes, um <span className="set-kw">contrato</span> integrado</span></SecHead>
          <p className="lead" data-reveal>Contrate uma disciplina isolada ou o escopo completo. Em ambos os casos, um engenheiro responde pelo resultado.</p>
        </div>
        <div className="svc" data-reveal>
          <DS.Tabs variant="list" items={D.services} value={tab} onChange={setTab} style={{ borderTop: '1px solid var(--border-default)' }} />
          <div key={tab} className="svc-panel set-enter" role="tabpanel" aria-label={s.label}>
            <div className="svc-body">
              <DS.IconBadge icon={s.icon} size="lg" />
              <h3>{s.label}</h3>
              <p className="svc-lead">{s.lead}</p>
              <p>{s.text}</p>
              <ul className="checks">{s.items.map((i) => <li key={i}><DS.Icon name="check" size={13} color="var(--icon-accent)" />{i}</li>)}</ul>
              <p className="svc-fit"><strong>Indicado para:</strong> {s.fit}</p>
              <div><DS.Button variant="outline" iconRight="arrow-right" onClick={() => nav('home', 'contato')}>Solicitar proposta</DS.Button></div>
            </div>
            <Slot id={'svc-' + s.id} ph={'Imagem — ' + s.label} className="svc-img" src={SVC_IMG[s.id]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section className="sec dark" aria-labelledby="metodo-h">
      <div className="wrap">
        <SecHead light over="Metodologia e governança" lead="Cada etapa termina com um entregável formal e um ponto de aprovação do cliente. Nenhuma fase começa sem a anterior validada."><span id="metodo-h">Do diagnóstico à <span style={{ color: 'var(--color-primary)' }}>entrega técnica</span></span></SecHead>
        <ol className="steps">
          {D.method.map((m, i) => (
            <li key={m.t} className="step" data-cascade>
              <div className="step-top"><DS.IconBadge icon={m.icon} /><span className="step-n">Etapa {String(i + 1).padStart(2, '0')}</span></div>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
              <div className="step-out"><span>Entregável</span>{m.out}</div>
            </li>))}
        </ol>
      </div>
    </section>
  );
}

function Proof() {
  return (
    <section className="sec" aria-labelledby="clientes-h">
      <div className="wrap">
        <SecHead over="Clientes atendidos"><span id="clientes-h">Quem confia na nossa <span className="set-kw">engenharia</span></span></SecHead>
        <ul className="logos" aria-label="Logotipos de clientes" data-reveal>
          {[1, 2, 3, 4, 5, 6].map((n) => <li key={n}><Slot id={'logo-' + n} ph={'Logo cliente ' + n} /></li>)}
        </ul>
        <div className="grid3 quotes">
          {D.testimonials.map((t) => (
            <figure key={t.r} className="quote" data-reveal>
              <DS.Icon name="quote-left" size={20} color="var(--icon-accent)" />
              <blockquote>{t.q}</blockquote>
              <figcaption><strong>{t.r}</strong><span>{t.c}</span></figcaption>
            </figure>))}
        </div>
      </div>
    </section>
  );
}

function Home({ nav, toast }) {
  return <>
    <Hero nav={nav} /><Kpis /><Swap /><Portfolio /><Services nav={nav} /><Method /><Proof />
    <ContactSection toast={toast} /><Faq nav={nav} />
  </>;
}

Object.assign(window, { Home });
