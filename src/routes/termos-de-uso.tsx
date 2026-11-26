import { createFileRoute, Link } from "@tanstack/react-router";
import { company } from "~/lib/company";
import { LegalPage } from "~/components/LegalPage";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    meta: [
      { title: "Termos de Uso — Nano Code Labs" },
      {
        name: "description",
        content: `Termos de Uso do site e dos canais de atendimento da Nano Code Labs (CNPJ ${company.cnpj}).`,
      },
    ],
    links: [{ rel: "canonical", href: `${company.site}/termos-de-uso` }],
  }),
  component: Terms,
});

function Terms() {
  const { address } = company;
  return (
    <LegalPage title="Termos de Uso">
      <p>
        Estes Termos de Uso regulam o acesso ao site <a href={company.site}>{company.domain}</a> e o contato com a{" "}
        <strong>{company.tradeName}</strong>, nome comercial de <strong>{company.legalName}</strong>, CNPJ{" "}
        <strong>{company.cnpj}</strong>, com sede na {address.street}, {address.district}, {address.city}/
        {address.state}, CEP {address.zip}.
      </p>

      <h2>1. Aceitação</h2>
      <p>
        Ao acessar este site ou entrar em contato conosco por qualquer canal, incluindo o WhatsApp, você declara ter
        lido e concordado com estes Termos e com a nossa <Link to="/politica-de-privacidade">Política de Privacidade</Link>.
      </p>

      <h2>2. Serviços</h2>
      <p>
        A Nano Code Labs presta serviços de desenvolvimento de software sob medida, integrações de sistemas (incluindo
        a API oficial do WhatsApp Business), suporte técnico, reparação e manutenção de computadores e periféricos e
        treinamento em informática. As condições específicas de cada projeto (escopo, prazos, valores e garantias) são
        definidas em proposta ou contrato próprio.
      </p>

      <h2>3. Comunicação via WhatsApp</h2>
      <ul>
        <li>Utilizamos o WhatsApp para atendimento, suporte e comunicações relacionadas aos serviços contratados ou solicitados.</li>
        <li>Mensagens são enviadas somente com o seu consentimento, e você pode cancelar o recebimento a qualquer momento respondendo <strong>SAIR</strong>.</li>
        <li>
          O uso do WhatsApp também está sujeito aos{" "}
          <a href="https://www.whatsapp.com/legal/terms-of-service" target="_blank" rel="noopener">Termos de Serviço do WhatsApp</a> e às{" "}
          <a href="https://business.whatsapp.com/policy" target="_blank" rel="noopener">Políticas Comerciais do WhatsApp</a>.
        </li>
        <li>É proibido utilizar nossos canais para envio de conteúdo ilícito, ofensivo, spam ou que viole direitos de terceiros.</li>
      </ul>

      <h2>4. Propriedade intelectual</h2>
      <p>Marca, logotipo, textos, layout e demais elementos deste site pertencem à Nano Code Labs e não podem ser reproduzidos sem autorização prévia. A titularidade de software desenvolvido para clientes é definida no respectivo contrato.</p>

      <h2>5. Limitação de responsabilidade</h2>
      <p>As informações deste site têm caráter institucional e podem ser alteradas sem aviso. A Nano Code Labs não se responsabiliza por indisponibilidades temporárias do site ou de serviços de terceiros (como a plataforma WhatsApp).</p>

      <h2>6. Legislação e foro</h2>
      <p>Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da Comarca de Porto Alegre/RS, ressalvados os direitos do consumidor previstos em lei.</p>

      <h2>7. Contato</h2>
      <p>
        E-mail: <a href={`mailto:${company.email}`}>{company.email}</a> · Telefone:{" "}
        <a href={company.phoneHref}>{company.phone}</a>
      </p>
    </LegalPage>
  );
}
