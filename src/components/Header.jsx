import { Button } from "primereact/button";

const navLinks = [
  { label: "Serviços", href: "#servicos" },
  { label: "Por que nós", href: "#por-que-nos" },
  { label: "Loja", href: "#loja" },
];

function Header() {
  return (
    <header
      className="flex align-items-center justify-content-between px-5 py-3 
        header-surface sticky top-0 z-5"
    >
      <div className="flex align-items-center gap-2">
        <span className="logo-badge flex align-items-center justify-content-center">
          <i className="pi pi-heart-fill" />
        </span>
        <span className="logo-text">
          Patas <span className="logo-amp"> &amp; </span> Cia
        </span>
      </div>

      <nav className="hidden md:flex align-items-center gap-4">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className="nav-link">
            {link.label}
          </a>
        ))}
      </nav>

      <div className="flex align-items-center gap-3">
        <Button label="Entrar" text className="text-color" />
        <Button label="Cadastrar" text className="btn-brand border-round-3x1" />
      </div>
    </header>
  );
}

export default Header;
