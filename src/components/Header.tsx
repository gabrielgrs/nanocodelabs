import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Brand } from "./Brand";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container">
        <Brand />
        <button
          className="menu-toggle"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ≡
        </button>
        <nav className={`nav${open ? " open" : ""}`}>
          <Link to="/" hash="servicos" onClick={close}>Serviços</Link>
          <Link to="/" hash="whatsapp" onClick={close}>WhatsApp API</Link>
          <Link to="/" hash="processo" onClick={close}>Processo</Link>
          <Link to="/" hash="empresa" onClick={close}>Empresa</Link>
          <Link to="/" hash="contato" className="btn btn-primary" onClick={close}>Fale conosco</Link>
        </nav>
      </div>
    </header>
  );
}
