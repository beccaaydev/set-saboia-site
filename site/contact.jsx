const RFP_TYPES = ['Projetos em BIM', 'Segurança e Tecnologia', 'Gestão de Obras', 'Consultoria e Treinamento BIM', 'Escopo integrado'];
const RFP_PRAZOS = ['Imediato — até 30 dias', '1 a 3 meses', '3 a 6 meses', 'Acima de 6 meses', 'Em definição'];
const RFP_TO = 'rvitayres@gmail.com';
// Cole aqui a Access Key do Web3Forms (web3forms.com). Vazio = usa FormSubmit.
const RFP_W3F_KEY = '';
const RFP_ENDPOINT = RFP_W3F_KEY ? 'https://api.web3forms.com/submit' : 'https://formsubmit.co/ajax/' + RFP_TO;
const RFP_EMPTY = { nome: '', cargo: '', empresa: '', cnpj: '', email: '', tel: '', tipo: '', prazo: '', local: '', desc: '' };

function ContactSection({ toast }) {
  const [v, setV] = React.useState(RFP_EMPTY);
  const [err, setErr] = React.useState({});
  const [files, setFiles] = React.useState([]);
  const [lgpd, setLgpd] = React.useState(false);
  const [drag, setDrag] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const formRef = React.useRef(null);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }); };
  const addFiles = (list) => {
    const ok = [...list].filter((f) => f.size <= 25 * 1024 * 1024);
    setFiles((cur) => [...cur, ...ok].slice(0, 5));
    if (ok.length < list.length) setErr((e) => ({ ...e, files: 'Arquivos acima de 25 MB foram ignorados. Envie um link de compartilhamento na descrição.' }));
  };
  const submit = (e) => {
    e.preventDefault();
    const n = {};
    if (!v.nome.trim()) n.nome = 'Informe seu nome.';
    if (!v.empresa.trim()) n.empresa = 'Informe a empresa.';
    if (!/^\S+@\S+\.\S+$/.test(v.email)) n.email = 'Informe um e-mail válido, ex.: nome@empresa.com.br.';
    if (!v.tipo) n.tipo = 'Selecione o tipo de projeto.';
    if (!v.prazo) n.prazo = 'Selecione o prazo estimado.';
    if (v.desc.trim().length < 20) n.desc = 'Descreva o escopo em pelo menos 20 caracteres.';
    if (!lgpd) n.lgpd = 'Autorize o contato para enviarmos a proposta.';
    setErr(n);
    if (Object.keys(n).length) {
      const first = formRef.current.querySelector('[aria-invalid="true"], #rfp-' + Object.keys(n)[0]);
      first && first.focus();
      return;
    }
    setSending(true);
    const fd = new FormData();
    if (RFP_W3F_KEY) { fd.append('access_key', RFP_W3F_KEY); fd.append('subject', 'Nova solicitação de proposta — ' + v.empresa + ' (' + v.tipo + ')'); fd.append('from_name', 'Site SET Saboia'); fd.append('replyto', v.email); }
    fd.append('_subject', 'Nova solicitação de proposta — ' + v.empresa + ' (' + v.tipo + ')');
    fd.append('_url', location.href);
    fd.append('_template', 'table');
    fd.append('_captcha', 'false');
    fd.append('_replyto', v.email);
    const rows = [['Nome completo', v.nome], ['Cargo', v.cargo], ['Empresa', v.empresa], ['CNPJ', v.cnpj], ['E-mail corporativo', v.email], ['Telefone', v.tel],
     ['Tipo de projeto', v.tipo], ['Prazo estimado', v.prazo], ['Localização da obra', v.local], ['Descrição do escopo', v.desc],
     ['Arquivos anexados', files.length ? files.map((f) => f.name).join(', ') : 'Nenhum'], ['Autorização LGPD', 'Sim'], ['Enviado em', new Date().toLocaleString('pt-BR')]]
      .map(([k, val]) => [k, val && String(val).trim() ? String(val) : '—']);
    rows.forEach(([k, val]) => fd.append(k, val));
    const subject = 'Nova solicitação de proposta — ' + v.empresa + ' (' + v.tipo + ')';
    const mailtoFallback = () => {
      const body = rows.map(([k, val]) => k.toUpperCase() + '\n' + val).join('\n\n') + (files.length ? '\n\n(Anexe aqui os arquivos listados acima.)' : '');
      location.href = 'mailto:' + RFP_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    };
    if (!RFP_W3F_KEY) files.forEach((f, i) => fd.append('anexo' + (i + 1), f, f.name));
    const nf = new FormData();
    nf.append('form-name', 'proposta');
    [['nome', v.nome], ['cargo', v.cargo], ['empresa', v.empresa], ['cnpj', v.cnpj], ['email', v.email], ['telefone', v.tel], ['tipo_projeto', v.tipo], ['prazo', v.prazo], ['localizacao', v.local], ['descricao', v.desc], ['lgpd', 'Sim'], ['enviado_em', new Date().toLocaleString('pt-BR')]]
      .forEach(([k, val]) => nf.append(k, val && String(val).trim() ? String(val) : '—'));
    files.forEach((f, i) => nf.append('anexo' + (i + 1), f, f.name));
    const viaNetlify = () => fetch('/', { method: 'POST', body: nf }).then((r) => { if (!r.ok) throw new Error('netlify ' + r.status); });
    const viaRemote = () => fetch(RFP_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then((r) => r.json().then((j) => { if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || 'Falha no envio (' + r.status + ')'); }));
    viaNetlify().catch((e1) => { console.warn('[RFP] Netlify Forms indisponível:', e1.message); return viaRemote(); })
      .then(() => {
        setV(RFP_EMPTY); setFiles([]); setLgpd(false);
        toast({ title: 'Solicitação enviada', message: 'Um engenheiro entrará em contato em até 2 dias úteis.' });
      })
      .catch((er) => {
        console.warn('[RFP] envio automático falhou:', er && er.message);
        if (/activat/i.test(er && er.message)) { toast({ tone: 'warning', title: 'Formulário aguardando ativação', message: 'Confirme o link de ativação enviado para ' + RFP_TO + ' e envie de novo.' }); return; }
        toast({ tone: 'warning', title: 'Abrindo seu e-mail', message: 'O envio automático falhou. Preparamos a mensagem com seus dados; basta clicar em enviar.' });
        mailtoFallback();
      })
      .finally(() => setSending(false));
  };
  const fld = (k, label, props = {}) => <DS.Input id={'rfp-' + k} label={label} value={v[k]} onChange={set(k)} error={err[k]} aria-invalid={err[k] ? 'true' : undefined} {...props} />;
  return (
    <section id="contato" className="sec band" aria-labelledby="contato-h">
      <div className="wrap contact">
        <div className="contact-side" data-reveal>
          <div className="over">Solicitação de proposta</div>
          <h2 id="contato-h">Envie o escopo do seu <span className="set-kw">projeto</span></h2>
          <p className="lead">Quanto mais detalhado o escopo, mais precisa a proposta. Aceitamos plantas em DWG, memoriais e modelos BIM.</p>
          <ol className="next">
            <li><span>1</span><div><strong>Análise do escopo</strong>Um engenheiro da área avalia o material enviado.</div></li>
            <li><span>2</span><div><strong>Contato em até 2 dias úteis</strong>Alinhamos premissas e, se preciso, agendamos visita técnica.</div></li>
            <li><span>3</span><div><strong>Proposta técnica e comercial</strong>Escopo, cronograma, equipe e investimento detalhados.</div></li>
          </ol>
          <div className="channels">
            <a href={D.contact.phoneHref}><DS.Icon name="phone" color="var(--icon-accent)" /> {D.contact.phone}</a>
            <a href={'mailto:' + D.contact.email}><DS.Icon name="envelope" color="var(--icon-accent)" /> {D.contact.email}</a>
            <span><DS.Icon name="location-dot" color="var(--icon-accent)" /> {D.contact.address}</span>
          </div>
        </div>
        <form ref={formRef} className="rfp" noValidate onSubmit={submit} data-reveal aria-describedby="rfp-req">
          <fieldset>
            <legend>Dados corporativos</legend>
            <div className="f2">
              {fld('nome', 'Nome completo', { required: true, autoComplete: 'name' })}
              {fld('cargo', 'Cargo', { autoComplete: 'organization-title' })}
              {fld('empresa', 'Empresa', { required: true, autoComplete: 'organization' })}
              {fld('cnpj', 'CNPJ', { inputMode: 'numeric', placeholder: '00.000.000/0000-00' })}
              {fld('email', 'E-mail corporativo', { required: true, type: 'email', autoComplete: 'email' })}
              {fld('tel', 'Telefone', { type: 'tel', autoComplete: 'tel' })}
            </div>
          </fieldset>
          <fieldset>
            <legend>Sobre o projeto</legend>
            <div className="f2">
              <DS.Select id="rfp-tipo" label="Tipo de projeto" required options={RFP_TYPES} placeholder="Selecione" value={v.tipo} onChange={set('tipo')} error={err.tipo} aria-invalid={err.tipo ? 'true' : undefined} />
              <DS.Select id="rfp-prazo" label="Prazo estimado" required options={RFP_PRAZOS} placeholder="Selecione" value={v.prazo} onChange={set('prazo')} error={err.prazo} aria-invalid={err.prazo ? 'true' : undefined} />
            </div>
            {fld('local', 'Localização da obra', { placeholder: 'Cidade, UF' })}
            {fld('desc', 'Descrição do escopo', { required: true, multiline: true, rows: 4, placeholder: 'Área, disciplinas envolvidas, etapa atual e restrições de operação' })}
            <div>
              <div className="lbl" id="up-lbl">Arquivos de escopo <span className="muted">(opcional)</span></div>
              <label className={'drop' + (drag ? ' on' : '')} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}>
                <input type="file" multiple accept=".pdf,.dwg,.rvt,.ifc,.zip,.xlsx" className="sr-only" aria-labelledby="up-lbl" aria-describedby="up-hint" onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
                <DS.Icon name="cloud-arrow-up" size={20} color="var(--icon-accent)" />
                <span><strong>Selecione ou arraste arquivos</strong><span id="up-hint" className="muted">PDF, DWG, RVT, IFC, ZIP ou XLSX · até 5 arquivos de 25 MB</span></span>
              </label>
              {err.files ? <div className="ferr">{err.files}</div> : null}
              {files.length ? <ul className="files">{files.map((f, i) => <li key={i}><DS.Icon name="file" size={12} color="var(--icon-muted)" /><span>{f.name}</span><button type="button" aria-label={'Remover ' + f.name} onClick={() => setFiles(files.filter((_, j) => j !== i))}><DS.Icon name="xmark" size={12} /></button></li>)}</ul> : null}
            </div>
          </fieldset>
          <div>
            <DS.Checkbox checked={lgpd} onChange={(c) => { setLgpd(c); if (c) setErr({ ...err, lgpd: undefined }); }} label="Autorizo a SET Saboia a usar estes dados para contato comercial, conforme a LGPD." />
            {err.lgpd ? <div className="ferr" role="alert">{err.lgpd}</div> : null}
          </div>
          <div className="rfp-foot">
            <span id="rfp-req" className="muted">* Campos obrigatórios</span>
            <DS.Button type="submit" size="lg" iconRight={sending ? undefined : 'paper-plane'} disabled={sending}>{sending ? 'Enviando…' : 'Enviar solicitação'}</DS.Button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Faq({ nav }) {
  const [open, setOpen] = React.useState(0);
  return (
    <section id="faq" className="sec" aria-labelledby="faq-h">
      <div className="wrap faq">
        <div className="faq-side" data-reveal>
          <div className="over">FAQ técnico</div>
          <h2 id="faq-h">Perguntas <span className="set-kw">frequentes</span></h2>
          <p className="lead">Escopo de atuação, certificações e metodologia BIM.</p>
          <div className="help">
            <DS.IconBadge icon="user-gear" tone="tint" />
            <strong>Sua dúvida é sobre um caso específico?</strong>
            <p>Fale direto com um engenheiro da área.</p>
            <DS.Button variant="outline" size="sm" icon="comment" onClick={() => window.open(D.contact.waHref, '_blank', 'noopener')}>Falar com um engenheiro</DS.Button>
          </div>
        </div>
        <div className="acc" data-reveal>
          {D.faq.map((f, i) => {
            const on = open === i;
            return (
              <div key={i} className={'acc-item' + (on ? ' on' : '')}>
                <h3><button id={'faq-b' + i} aria-expanded={on} aria-controls={'faq-p' + i} onClick={() => setOpen(on ? -1 : i)}>
                  <span>{f.q}</span><i className="fa-solid fa-plus" aria-hidden="true"></i>
                </button></h3>
                <div id={'faq-p' + i} role="region" aria-labelledby={'faq-b' + i} className="acc-p" hidden={!on}><p>{f.a}</p></div>
              </div>);
          })}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { ContactSection, Faq });
