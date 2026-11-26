import { createFileRoute, Link } from "@tanstack/react-router";
import { company, fullAddress } from "~/lib/company";
import { Reveal } from "~/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nano Code Labs — Software House em Porto Alegre" },
      {
        name: "description",
        content: `Nano Code Labs é uma software house de Porto Alegre/RS. Desenvolvimento de software sob medida, integrações com a API oficial do WhatsApp Business, suporte técnico e treinamento em tecnologia. CNPJ ${company.cnpj}.`,
      },
      { property: "og:title", content: "Nano Code Labs — Software House" },
      {
        property: "og:description",
        content: "Software sob medida, integrações WhatsApp Business API, suporte e treinamento em tecnologia.",
      },
      { property: "og:url", content: `${company.site}/` },
    ],
    links: [{ rel: "canonical", href: `${company.site}/` }],
  }),
  component: Home,
});

const marquee = [
  "Software sob medida",
  "WhatsApp Business API",
  "Automação",
  "Aplicações Web",
  "Integrações",
  "Suporte técnico",
  "Treinamento",
];

const services = [
  {
    title: "Software sob medida",
    text: "Sistemas web, painéis administrativos, APIs e aplicações construídas para o processo real do seu negócio.",
    icon: <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />,
  },
  {
    title: "Integrações WhatsApp",
    text: "Integração com a API oficial do WhatsApp Business (Cloud API): notificações, atendimento, chatbots e envio de mensagens com consentimento.",
    icon: <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" />,
  },
  {
    title: "Suporte & manutenção",
    text: "Manutenção de sistemas, computadores e periféricos, monitoramento, correções e evolução contínua de software em produção.",
    icon: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4Z" />,
  },
  {
    title: "Treinamento em TI",
    text: "Capacitação de equipes em ferramentas, boas práticas de desenvolvimento e uso dos sistemas que entregamos.",
    icon: (
      <>
        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </>
    ),
  },
];

const steps = [
  ["Diagnóstico", "Entendemos o problema, o processo e as métricas que importam."],
  ["Protótipo", "Validamos a solução rápido, antes de investir pesado."],
  ["Desenvolvimento", "Ciclos curtos, entregas frequentes e código testado."],
  ["Suporte", "Monitoramento, manutenção e treinamento da sua equipe."],
];

const stats = [
  ["2019", "Ano de fundação"],
  ["POA", "Sede em Porto Alegre/RS"],
  ["LGPD", "Privacidade por padrão"],
  ["<24h", "Tempo de resposta"],
];

function Home() {
  const companyRows: [string, React.ReactNode][] = [
    ["Nome comercial", company.tradeName],
    ["Razão social", company.legalName],
    ["CNPJ", <span className="mono">{company.cnpj} ({company.cnpjType})</span>],
    ["Situação cadastral", <span className="badge"><i className="dot" /> {company.status}</span>],
    ["Data de abertura", company.openedAt],
    ["Natureza jurídica", company.legalNature],
    ["Porte", company.size],
    ["Atividade principal", company.mainActivity],
    ["Atividade secundária", company.secondaryActivity],
    ["Endereço", fullAddress],
    ["E-mail", <a href={`mailto:${company.email}`}>{company.email}</a>],
    ["Telefone", <a href={company.phoneHref}>{company.phone}</a>],
    ["Site", <a href={company.site}>{company.domain}</a>],
  ];

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="glow" aria-hidden="true" />
        <div className="container">
          <span className="tag"><i className="dot" /> Software House · Porto Alegre/RS · desde 2019</span>
          <h1>
            Código <span className="outline">pequeno.</span>
            <br />
            <span className="grad">Impacto enorme.</span>
          </h1>
          <p className="lead">
            A <strong>Nano Code Labs</strong> projeta, desenvolve e mantém software sob medida — de sistemas web a
            automações e integrações oficiais com o <strong>WhatsApp Business Platform</strong> da Meta. Engenharia
            enxuta, entrega rápida e suporte próximo.
          </p>
          <div className="ctas">
            <Link to="/" hash="contato" className="btn btn-primary">Iniciar um projeto →</Link>
            <Link to="/" hash="servicos" className="btn btn-ghost">Ver serviços</Link>
          </div>

          <Reveal className="terminal" aria-hidden="true">
            <div className="terminal-bar"><span /><span /><span /><em>~/nanocodelabs — zsh</em></div>
            <pre>
              <span className="c"># deploy de uma nova integração</span>{"\n"}
              <span className="k">$</span> nano deploy --project <span className="s">"atendimento-whatsapp"</span>{"\n"}
              {"  "}✓ webhook verificado  <span className="c">graph.facebook.com</span>{"\n"}
              {"  "}✓ templates de mensagem aprovados{"\n"}
              {"  "}✓ testes passando     <span className="s">128/128</span>{"\n"}
              {"  "}✓ online em           <span className="s">https://app.cliente.com.br</span>{"\n"}
              <span className="k">$</span> <span className="s">_</span>
            </pre>
          </Reveal>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      {/* SERVIÇOS */}
      <section id="servicos">
        <div className="container">
          <span className="eyebrow">// O que fazemos</span>
          <Reveal as="h2" className="section-title">Tecnologia que resolve, não que complica.</Reveal>
          <Reveal as="p" className="section-sub">
            Atuamos de ponta a ponta: do diagnóstico ao código em produção, com manutenção contínua e capacitação da
            sua equipe.
          </Reveal>
          <Reveal className="cards">
            {services.map((s, i) => (
              <article className="card" key={s.title}>
                <span className="num">0{i + 1}</span>
                <div className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>{s.icon}</svg>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* WHATSAPP */}
      <section id="whatsapp" className="wa">
        <div className="glow" aria-hidden="true" />
        <div className="container wa-grid">
          <div>
            <span className="eyebrow">// WhatsApp Business Platform</span>
            <Reveal as="h2" className="section-title">Conversas que viram operação.</Reveal>
            <Reveal as="p" className="section-sub">
              Desenvolvemos soluções sobre a API oficial do WhatsApp, seguindo as{" "}
              <a href="https://business.whatsapp.com/policy" target="_blank" rel="noopener">
                Políticas Comerciais do WhatsApp
              </a>{" "}
              e os Termos da Meta. Mensagens são enviadas apenas para quem consentiu em recebê-las.
            </Reveal>
            <Reveal as="ul" className="checklist">
              <li>Confirmações de pedido, agendamentos e lembretes automáticos</li>
              <li>Atendimento com chatbot e transbordo para humanos</li>
              <li>Gestão de templates de mensagem e opt-in / opt-out</li>
              <li>Webhooks, CRM e integração com sistemas existentes</li>
              <li>Tratamento de dados em conformidade com a LGPD</li>
            </Reveal>
          </div>
          <Reveal className="phone" aria-hidden="true">
            <div className="phone-head">
              <div className="avatar">N</div>
              <div><b>Nano Code Labs</b><small>● conta comercial</small></div>
            </div>
            <div className="msgs">
              <div className="msg in">Oi! Quero acompanhar meu pedido 📦<small>14:02</small></div>
              <div className="msg out">Olá! Seu pedido #4821 saiu para entrega e chega hoje até as 18h. 🚚<small>14:02 ✓✓</small></div>
              <div className="msg in">Perfeito, obrigado!<small>14:03</small></div>
              <div className="msg out">Disponha! Responda <b>SAIR</b> a qualquer momento para não receber mais avisos.<small>14:03 ✓✓</small></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESSO */}
      <section id="processo">
        <div className="container">
          <span className="eyebrow">// Como trabalhamos</span>
          <Reveal as="h2" className="section-title">Do briefing ao deploy, sem atrito.</Reveal>
          <Reveal className="steps">
            {steps.map(([t, d]) => (
              <div className="step" key={t}><h4>{t}</h4><p>{d}</p></div>
            ))}
          </Reveal>
          <Reveal className="stats">
            {stats.map(([n, l]) => (
              <div className="stat" key={n}><b>{n}</b><span>{l}</span></div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* EMPRESA */}
      <section id="empresa" className="wa">
        <div className="container company">
          <div>
            <span className="eyebrow">// Dados da empresa</span>
            <Reveal as="h2" className="section-title">Transparência começa aqui.</Reveal>
            <Reveal as="p" className="section-sub">
              Nano Code Labs é o nome comercial da empresa abaixo, regularmente inscrita no Cadastro Nacional da
              Pessoa Jurídica (CNPJ) da Receita Federal do Brasil.
            </Reveal>
          </div>
          <Reveal as="dl" className="data-table">
            {companyRows.map(([k, v]) => (
              <div className="data-row" key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato">
        <div className="container">
          <Reveal className="contact-box">
            <span className="eyebrow">// Contato</span>
            <h2 style={{ marginTop: 16 }}>Vamos construir algo <span className="accent">juntos?</span></h2>
            <div className="contact-grid">
              <div className="contact-item"><small>E-mail</small><a href={`mailto:${company.email}`}>{company.email}</a></div>
              <div className="contact-item"><small>Telefone</small><a href={company.phoneHref}>{company.phone}</a></div>
              <div className="contact-item">
                <small>Endereço</small>
                <p>
                  {company.address.street}<br />
                  {company.address.district} — {company.address.city}/{company.address.state}<br />
                  CEP {company.address.zip}
                </p>
              </div>
            </div>
            <div className="ctas">
              <a className="btn btn-primary" href={`mailto:${company.email}?subject=${encodeURIComponent("Projeto - Nano Code Labs")}`}>
                Enviar e-mail →
              </a>
              <a className="btn btn-ghost" href={company.phoneHref}>Ligar agora</a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
