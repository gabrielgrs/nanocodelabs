import { Link } from "@tanstack/react-router";
import { company } from "~/lib/company";
import { Brand } from "./Brand";

export function Footer() {
  const { address } = company;
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p style={{ marginTop: 16, maxWidth: "42ch" }}>
              Software house em Porto Alegre/RS. Software sob medida, integrações WhatsApp Business, suporte e
              treinamento em tecnologia.
            </p>
          </div>
          <div>
            <h5>Institucional</h5>
            <ul>
              <li><Link to="/" hash="servicos">Serviços</Link></li>
              <li><Link to="/" hash="empresa">Dados da empresa</Link></li>
              <li><Link to="/" hash="contato">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h5>Legal</h5>
            <ul>
              <li><Link to="/politica-de-privacidade">Política de Privacidade</Link></li>
              <li><Link to="/termos-de-uso">Termos de Uso</Link></li>
              <li><Link to="/exclusao-de-dados">Exclusão de Dados</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-legal">
          <span>
            © {new Date().getFullYear()} {company.tradeName} — {company.legalName} · CNPJ {company.cnpj}
          </span>
          <span>
            {address.street} · {address.district} · {address.city}/{address.state} · CEP {address.zip}
          </span>
        </div>
      </div>
    </footer>
  );
}
