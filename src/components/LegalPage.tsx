import type { ReactNode } from "react";
import { LAST_UPDATED } from "~/lib/company";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="legal">
      <div className="container">
        <span className="eyebrow">// Legal</span>
        <h1>{title}</h1>
        <p className="updated">Última atualização: {LAST_UPDATED}</p>
        {children}
      </div>
    </main>
  );
}
