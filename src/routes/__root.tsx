/// <reference types="vite/client" />
import type { ReactNode } from "react";
import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import appCss from "~/styles.css?url";
import { company } from "~/lib/company";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.tradeName,
  legalName: company.legalName,
  taxID: company.cnpj,
  url: company.site,
  logo: `${company.site}/favicon.svg`,
  foundingDate: company.openedAtIso,
  email: company.email,
  telephone: company.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.state,
    postalCode: company.address.zip.replace("-", ""),
    addressCountry: "BR",
  },
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Nano Code Labs — Software House em Porto Alegre" },
      { name: "theme-color", content: "#07080a" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: company.tradeName },
      // Verificação de domínio da Meta: descomente e cole o código do Business Manager
      // { name: "facebook-domain-verification", content: "SEU_CODIGO_AQUI" },
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <div className="grid-bg" aria-hidden="true" />
      <Header />
      <Outlet />
      <Footer />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
