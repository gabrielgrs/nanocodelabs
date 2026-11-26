import { createFileRoute } from "@tanstack/react-router";
import { company, fullAddress } from "~/lib/company";
import { LegalPage } from "~/components/LegalPage";

export const Route = createFileRoute("/exclusao-de-dados")({
  head: () => ({
    meta: [
      { title: "Exclusão de Dados — Nano Code Labs" },
      {
        name: "description",
        content: `Como solicitar a exclusão dos seus dados pessoais junto à Nano Code Labs (CNPJ ${company.cnpj}).`,
      },
    ],
    links: [{ rel: "canonical", href: `${company.site}/exclusao-de-dados` }],
  }),
  component: DataDeletion,
});

function DataDeletion() {
  const subject = encodeURIComponent("Solicitação de exclusão de dados");
  return (
    <LegalPage title="Exclusão de Dados">
      <p>
        Você pode solicitar, a qualquer momento e gratuitamente, a exclusão dos dados pessoais que a{" "}
        <strong>{company.tradeName}</strong> ({company.legalName} — CNPJ {company.cnpj}) mantém sobre você, incluindo
        dados obtidos por meio do WhatsApp ou de aplicativos integrados às plataformas da Meta.
      </p>

      <h2>Como solicitar</h2>
      <ol>
        <li>
          Envie um e-mail para <a href={`mailto:${company.email}?subject=${subject}`}>{company.email}</a> com o assunto{" "}
          <strong>"Solicitação de exclusão de dados"</strong>.
        </li>
        <li>Informe seu nome e o número de telefone/WhatsApp ou e-mail usado no contato conosco.</li>
        <li>Alternativamente, envie a mensagem <strong>"EXCLUIR MEUS DADOS"</strong> na conversa de WhatsApp com a Nano Code Labs.</li>
      </ol>

      <h2>O que acontece depois</h2>
      <ul>
        <li>Confirmaremos o recebimento da solicitação e poderemos pedir informações para verificar sua identidade.</li>
        <li>Os dados serão excluídos ou anonimizados em até <strong>15 dias</strong>, conforme o art. 19 da LGPD.</li>
        <li>Você receberá uma confirmação quando a exclusão for concluída.</li>
        <li>Dados que precisemos manter por obrigação legal ou regulatória (por exemplo, documentos fiscais) serão mantidos apenas pelo prazo exigido e de forma restrita.</li>
      </ul>

      <h2>Contato</h2>
      <dl className="data-table">
        <div className="data-row"><dt>E-mail</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
        <div className="data-row"><dt>Telefone</dt><dd><a href={company.phoneHref}>{company.phone}</a></dd></div>
        <div className="data-row"><dt>Endereço</dt><dd>{fullAddress}</dd></div>
      </dl>
    </LegalPage>
  );
}
