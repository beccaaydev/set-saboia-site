function About({ nav }) {
  const A = D.about;
  return <>
    <section className="phero" aria-labelledby="sobre-h">
      <div className="wrap phero-in">
        <div data-hero>
          <div className="over" style={{ color: 'var(--color-primary)' }}>Sobre nós</div>
          <h1 id="sobre-h">Engenharia aliada à <span style={{ color: 'var(--color-primary)' }}>tecnologia</span></h1>
          <p>A SET Saboia Engenharia e Tecnologia elabora projetos em BIM (Building Information Modeling), processo que minimiza erros e torna o desenvolvimento mais ágil e assertivo.</p>
          <p>Atuamos em gestão técnica e consultoria de projetos de segurança e CFTV, projetos complementares, obras civis, obras em contêiner, automação residencial integrada à energia solar, PPCI e SPDA.</p>
        </div>
        <Slot id="about-hero" ph="Foto da equipe em campo" className="phero-img" />
      </div>
    </section>

    <section className="sec" aria-labelledby="hist-h">
      <div className="wrap">
        <SecHead over="Histórico"><span id="hist-h">Uma trajetória construída por <span className="set-kw">etapas</span></span></SecHead>
        <div className="tl-wrap">
          <div className="tl-track" aria-hidden="true"></div><div className="tl-fill" aria-hidden="true"></div>
          <ol className="tl">
            {A.timeline.map((t) => <li key={t.y} data-reveal><span className="tl-y">{t.y}</span><div><h3>{t.t}</h3><p>{t.d}</p></div></li>)}
          </ol>
        </div>
      </div>
    </section>

    <section className="sec band" aria-labelledby="mvv-h">
      <div className="wrap">
        <SecHead over="Missão, visão e valores"><span id="mvv-h">O que orienta cada <span className="set-kw">decisão</span> técnica</span></SecHead>
        <div className="mv" data-reveal>
          <div><h3>Missão</h3><p>Elaborar projetos em BIM que minimizem erros e tornem cada etapa da construção mais ágil e assertiva, com responsabilidade técnica do início ao fim.</p></div>
          <div><h3>Visão</h3><p>Ser a referência do Nordeste em projetos industriais integrados, reconhecida pelo rigor de método e pela transparência com o cliente.</p></div>
        </div>
        <div className="grid4">
          {A.values.map((x) => <div key={x.t} data-reveal><div className="lift"><DS.Card icon={<DS.IconBadge icon={x.i} />} title={x.t} description={x.d} style={{ height: '100%' }} /></div></div>)}
        </div>
      </div>
    </section>

    <section className="sec" aria-labelledby="lid-h">
      <div className="wrap">
        <SecHead over="Liderança técnica" lead="Cada contrato tem um engenheiro responsável, com ART emitida e acesso direto do cliente."><span id="lid-h">Quem responde pelos <span className="set-kw">projetos</span></span></SecHead>
        <div className="grid4">
          {A.team.map((p, i) => (
            <div key={p.r} className="person" data-reveal>
              <Slot id={'team-' + i} ph="Retrato" className="person-img" />
              <div className="person-b"><span className="person-n">{p.n || 'Nome do responsável'}</span><h3>{p.r}</h3><p>{p.s}</p><span className="muted">{p.crea || 'CREA 000000-0'}</span></div>
            </div>))}
        </div>
      </div>
    </section>

    <section className="sec band" aria-labelledby="cert-h">
      <div className="wrap cert">
        <div>
          <SecHead over="Conformidade e sustentabilidade" lead="Certificações Autodesk em projetos arquitetônicos, elétricos e hidrossanitários, com responsabilidade técnica registrada no CREA."><span id="cert-h">Certificações e <span className="set-kw">normas</span> aplicadas</span></SecHead>
          <div className="certs">
            {A.certs.map((c) => <div key={c.d} className="lift" data-reveal><div className="certc"><DS.IconBadge icon="certificate" /><div><strong>{c.d}</strong><span>{c.c}</span></div></div></div>)}
          </div>
        </div>
        <div className="cert-r" data-reveal>
          <h3>Normas regulamentadoras e ABNT</h3>
          <ul className="norms">{A.norms.map((n) => <li key={n}>{n}</li>)}</ul>
          <h3>Compromisso ambiental</h3>
          <ul className="checks">
            <li><DS.Icon name="check" size={13} color="var(--icon-accent)" />Plano de gerenciamento de resíduos em todas as obras</li>
            <li><DS.Icon name="check" size={13} color="var(--icon-accent)" />Compatibilização BIM para reduzir retrabalho e desperdício</li>
            <li><DS.Icon name="check" size={13} color="var(--icon-accent)" />Eficiência energética como critério de projeto</li>
          </ul>
        </div>
      </div>
    </section>

    <CtaBand nav={nav} />
  </>;
}

function CtaBand({ nav }) {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="wrap cta-in" data-reveal>
        <div><h2 id="cta-h">Vamos planejar o seu próximo projeto</h2><p>Envie o escopo e receba uma proposta técnica detalhada.</p></div>
        <DS.Button variant="secondary" size="lg" iconRight="arrow-right" onClick={() => nav('home', 'contato')}>Falar com a equipe comercial</DS.Button>
      </div>
    </section>
  );
}

function PostMeta({ p }) {
  return <div className="meta"><span>{p.a}</span><span><time>{p.d}</time></span><span>{p.m} min de leitura</span></div>;
}

function Blog({ toast }) {
  const B = D.blog;
  const [q, setQ] = React.useState('');
  const [cat, setCat] = React.useState('Todas');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const list = B.posts.filter((p) => (cat === 'Todas' || p.cat === cat) && (!q || norm(p.title + ' ' + p.ex).includes(norm(q))));
  const showFeat = (cat === 'Todas' || cat === B.featured.cat) && (!q || norm(B.featured.title + B.featured.ex).includes(norm(q)));
  return <>
    <section className="bhero" aria-labelledby="blog-h">
      <div className="wrap">
        <div className="bhero-top" data-hero>
          <div>
            <div className="over">Blog</div>
            <h1 id="blog-h">Conhecimento <span className="set-kw">técnico</span></h1>
            <p className="lead">Artigos da nossa equipe sobre engenharia, normas, automação e gestão de obras.</p>
          </div>
          <form role="search" onSubmit={(e) => e.preventDefault()} className="bsearch">
            <DS.Input id="blog-q" icon="magnifying-glass" label="Buscar artigos" placeholder="Ex.: NR-12, BIM, CLP" value={q} onChange={(e) => setQ(e.target.value)} type="search" />
          </form>
        </div>
        <div className="filters" role="group" aria-label="Filtrar por categoria" data-hero>
          {['Todas', ...B.cats].map((c) => <DS.Tag key={c} selected={cat === c} onClick={() => setCat(c)}>{c}</DS.Tag>)}
        </div>
      </div>
    </section>

    <section className="sec" aria-label="Artigos">
      <div className="wrap">
        <p className="sr-only" aria-live="polite">{list.length + (showFeat ? 1 : 0)} artigos encontrados</p>
        {showFeat ? (
          <article className="feat" data-hero>
            <Slot id="blog-feat" ph="Imagem técnica do artigo" className="feat-img" />
            <div className="feat-b">
              <div><DS.Badge tone="solid">Destaque</DS.Badge> <DS.Badge tone="brand">{B.featured.cat}</DS.Badge></div>
              <h2><a href={'#/blog/' + B.featured.id} className="plink">{B.featured.title}</a></h2>
              <p>{B.featured.ex}</p>
              <PostMeta p={B.featured} />
              <div><DS.Button variant="outline" iconRight="arrow-right" onClick={() => { location.hash = '#/blog/' + B.featured.id; }}>Ler artigo completo</DS.Button></div>
            </div>
          </article>) : null}
        {list.length ? (
          <>
            <h2 className="sub-h">Artigos recentes</h2>
            <div className="grid3" key={cat + q}>
              {list.map((p, i) => (
                <div key={p.id} className="set-enter lift" style={{ animationDelay: i * 60 + 'ms' }}><article className="post">
                  <Slot id={'post-' + p.id} ph="Imagem do artigo" className="post-img" />
                  <div className="post-b">
                    <div><DS.Badge tone="brand">{p.cat}</DS.Badge></div>
                    <h3><a href={'#/blog/' + p.id} className="plink">{p.title}</a></h3>
                    <p>{p.ex}</p>
                    <PostMeta p={p} />
                  </div>
                </article></div>))}
            </div>
          </>) : !showFeat ? (
          <div className="empty">
            <DS.IconBadge icon="magnifying-glass" tone="tint" />
            <h2 className="sub-h">Nenhum artigo encontrado</h2>
            <p>Tente outro termo ou veja todas as categorias.</p>
            <DS.Button variant="outline" onClick={() => { setQ(''); setCat('Todas'); }}>Limpar filtros</DS.Button>
          </div>) : null}
      </div>
    </section>

  </>;
}

Object.assign(window, { About, Blog, CtaBand });
