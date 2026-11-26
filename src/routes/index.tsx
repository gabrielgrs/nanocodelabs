import { createFileRoute, Link } from "@tanstack/react-router";
import { company, fullAddress } from "~/lib/company";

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

function Home() {
  const companyRows: [string, React.ReactNode][] = [
    ["Nome comercial", company.tradeName],
    ["Razão social", company.legalName],
    ["CNPJ", <>{company.cnpj} ({company.cnpjType})</>],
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
      <section className="hero">
        <div className="container">
          <span className="tag"><i className="dot" /> Software house · Porto Alegre/RS · desde 2019</span>
          <h1>Software sob medida, do código ao WhatsApp.</h1>
          <p className="lead">
            A <strong>Nano Code Labs</strong> projeta, desenvolve e mantém sistemas web, automações e integrações
            oficiais com o <strong>WhatsApp Business Platform</strong> da Meta.
          </p>
          <div className="ctas">
            <Link to="/" hash="contato" className="btn btn-primary">Fale conosco</Link>
            <Link to="/" hash="servicos" className="btn btn-ghost">Ver serviços</Link>
          </div>
        </div>
      </section>

      <section id="servicos">
        <div className="container">
          <span className="eyebrow">Serviços</span>
          <h2 className="section-title">O que fazemos</h2>
          <p className="section-sub">
            Do diagnóstico ao código em produção, com manutenção contínua e capacitação da sua equipe.
          </p>
          <div className="cards">
            {services.map((s) => (
              <article className="card" key={s.title}>
                <div className="icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>{s.icon}</svg>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="whatsapp" className="alt">
        <div className="container split">
          <div>
            <span className="eyebrow">WhatsApp Business Platform</span>
            <h2 className="section-title">Integrações com a API oficial do WhatsApp</h2>
            <p className="section-sub">
              Seguimos as{" "}
              <a href="https://business.whatsapp.com/policy" target="_blank" rel="noopener">
                Políticas Comerciais do WhatsApp
              </a>{" "}
              e os Termos da Meta. Mensagens são enviadas apenas para quem consentiu em recebê-las.
            </p>
          </div>
          <ul className="checklist">
            <li>Confirmações de pedido, agendamentos e lembretes automáticos</li>
            <li>Atendimento com chatbot e transbordo para humanos</li>
            <li>Gestão de templates de mensagem e opt-in / opt-out</li>
            <li>Webhooks, CRM e integração com sistemas existentes</li>
            <li>Tratamento de dados em conformidade com a LGPD</li>
          </ul>
        </div>
      </section>

      <section id="processo">
        <div className="container">
          <span className="eyebrow">Processo</span>
          <h2 className="section-title">Como trabalhamos</h2>
          <div className="steps">
            {steps.map(([t, d]) => (
              <div className="step" key={t}><h4>{t}</h4><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="empresa" className="alt">
        <div className="container split">
          <div>
            <span className="eyebrow">Empresa</span>
            <h2 className="section-title">Dados da empresa</h2>
            <p className="section-sub">
              Nano Code Labs é o nome comercial da empresa abaixo, regularmente inscrita no Cadastro Nacional da
              Pessoa Jurídica (CNPJ) da Receita Federal do Brasil.
            </p>
          </div>
          <dl className="data-table">
            {companyRows.map(([k, v]) => (
              <div className="data-row" key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contato">
        <div className="container">
          <span className="eyebrow">Contato</span>
          <h2 className="section-title">Vamos conversar sobre o seu projeto</h2>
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
        </div>
      </section>
    </main>
  );
}
