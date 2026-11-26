import { createFileRoute, Link } from "@tanstack/react-router";
import { company } from "~/lib/company";
import { LegalPage } from "~/components/LegalPage";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Nano Code Labs" },
      {
        name: "description",
        content: `Política de Privacidade da Nano Code Labs (CNPJ ${company.cnpj}), em conformidade com a LGPD e com o uso do WhatsApp Business.`,
      },
    ],
    links: [{ rel: "canonical", href: `${company.site}/politica-de-privacidade` }],
  }),
  component: Privacy,
});

function Privacy() {
  const { address } = company;
  return (
    <LegalPage title="Política de Privacidade">
      <p>
        Esta Política de Privacidade descreve como a <strong>{company.tradeName}</strong>, nome comercial de{" "}
        <strong>{company.legalName}</strong>, inscrita no CNPJ sob o nº <strong>{company.cnpj}</strong>, com sede na{" "}
        {address.street}, {address.district}, {address.city}/{address.state}, CEP {address.zip} ("Nano Code Labs",
        "nós"), coleta, utiliza, armazena e protege dados pessoais, em conformidade com a Lei Geral de Proteção de
        Dados Pessoais (Lei nº 13.709/2018 — LGPD).
      </p>

      <h2>1. Controlador e contato</h2>
      <p>
        O controlador dos dados pessoais é a Nano Code Labs. Dúvidas, solicitações ou reclamações sobre privacidade
        podem ser enviadas para <a href={`mailto:${company.email}`}>{company.email}</a> ou pelo telefone{" "}
        <a href={company.phoneHref}>{company.phone}</a>.
      </p>

      <h2>2. Dados que coletamos</h2>
      <ul>
        <li><strong>Dados de contato:</strong> nome, e-mail, telefone e número de WhatsApp, fornecidos por você ao entrar em contato conosco.</li>
        <li><strong>Conteúdo de mensagens:</strong> mensagens trocadas conosco por e-mail, telefone ou WhatsApp.</li>
        <li><strong>Dados de uso:</strong> informações técnicas como endereço IP, tipo de navegador e páginas acessadas, coletadas de forma automática pela hospedagem do site.</li>
        <li><strong>Dados de clientes:</strong> dados tratados em nome de clientes nos sistemas que desenvolvemos ou mantemos, situação em que atuamos como operadores.</li>
      </ul>

      <h2>3. Uso do WhatsApp Business Platform</h2>
      <p>Utilizamos e desenvolvemos soluções com a API oficial do WhatsApp Business, fornecida pela Meta Platforms, Inc. Ao conversar conosco pelo WhatsApp:</p>
      <ul>
        <li>enviamos mensagens apenas a pessoas que nos forneceram seu número e consentiram em recebê-las (opt-in);</li>
        <li>você pode deixar de receber mensagens a qualquer momento respondendo <strong>SAIR</strong> ou solicitando por e-mail (opt-out);</li>
        <li>
          as mensagens são processadas pela infraestrutura da Meta, sujeitas também à{" "}
          <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener">Política de Privacidade do WhatsApp</a>;
        </li>
        <li>não vendemos, alugamos ou compartilhamos números de telefone ou conteúdo de conversas para fins de marketing de terceiros.</li>
      </ul>

      <h2>4. Finalidades e bases legais</h2>
      <ul>
        <li>Responder contatos e solicitações de orçamento — <em>procedimentos preliminares de contrato</em> (art. 7º, V, LGPD);</li>
        <li>Prestar os serviços contratados e enviar comunicações operacionais — <em>execução de contrato</em> (art. 7º, V);</li>
        <li>Enviar mensagens informativas — <em>consentimento</em> (art. 7º, I);</li>
        <li>Cumprir obrigações legais, fiscais e regulatórias — <em>cumprimento de obrigação legal</em> (art. 7º, II);</li>
        <li>Garantir a segurança do site e prevenir fraudes — <em>legítimo interesse</em> (art. 7º, IX).</li>
      </ul>

      <h2>5. Compartilhamento</h2>
      <p>Podemos compartilhar dados apenas com fornecedores essenciais à operação (como provedores de hospedagem, e-mail e a Meta, no caso do WhatsApp), sempre na medida necessária, ou quando exigido por lei ou ordem judicial.</p>

      <h2>6. Armazenamento e segurança</h2>
      <p>Adotamos medidas técnicas e organizacionais razoáveis para proteger os dados contra acesso não autorizado, perda ou alteração, incluindo criptografia em trânsito (HTTPS) e controle de acesso. Os dados são mantidos pelo tempo necessário às finalidades descritas ou pelo prazo exigido em lei.</p>

      <h2>7. Cookies</h2>
      <p>Este site não utiliza cookies de rastreamento ou publicidade. Fontes tipográficas podem ser carregadas a partir do Google Fonts.</p>

      <h2>8. Seus direitos</h2>
      <p>
        Nos termos do art. 18 da LGPD, você pode solicitar: confirmação da existência de tratamento; acesso aos dados;
        correção de dados incompletos ou desatualizados; anonimização, bloqueio ou eliminação; portabilidade;
        informação sobre compartilhamento; e revogação do consentimento. Veja como solicitar a exclusão em{" "}
        <Link to="/exclusao-de-dados">Exclusão de Dados</Link>.
      </p>

      <h2>9. Alterações</h2>
      <p>Esta política pode ser atualizada periodicamente. A data da última atualização está indicada no topo desta página.</p>
    </LegalPage>
  );
}
