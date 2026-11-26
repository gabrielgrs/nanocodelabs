// Dados oficiais do Cartão CNPJ — mantenha idênticos ao comprovante da Receita Federal.
// A Meta compara essas informações com os documentos enviados na verificação da empresa.
export const company = {
  tradeName: "Nano Code Labs",
  legalName: "GABRIEL GONCALVES RIBEIRO 01996864084",
  cnpj: "33.477.826/0001-03",
  cnpjType: "Matriz",
  status: "ATIVA",
  openedAt: "27/04/2019",
  openedAtIso: "2019-04-27",
  legalNature: "213-5 — Empresário (Individual)",
  size: "ME — Microempresa",
  mainActivity: "95.11-8-00 — Reparação e manutenção de computadores e de equipamentos periféricos",
  secondaryActivity: "85.99-6-03 — Treinamento em informática",
  address: {
    street: "R José do Patrocínio, 512, Apt 402",
    district: "Cidade Baixa",
    city: "Porto Alegre",
    state: "RS",
    zip: "90050-003",
  },
  email: "grxgabriel@gmail.com",
  phone: "(51) 3058-1109",
  phoneHref: "tel:+555130581109",
  phoneE164: "+55-51-3058-1109",
  site: "https://nanocodelabs.com.br",
  domain: "nanocodelabs.com.br",
} as const;

export const fullAddress = `${company.address.street} — ${company.address.district}, ${company.address.city}/${company.address.state} — CEP ${company.address.zip}`;

export const LAST_UPDATED = "26/11/2026";
