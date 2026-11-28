"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import styles from "./Navbar.module.css";

const links = [
  { href: "/menu", label: "Menú" },
  { href: "/acerca", label: "Acerca de" },
  { href: "/contacto", label: "Contacto" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <div className={styles.bar}>
        <Logo />
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          <span aria-hidden="true" className={styles.burger} data-open={open ? "true" : "false"} />
        </button>
        <nav id="nav-menu" className={styles.nav} data-open={open ? "true" : "false"}>
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? styles.active : undefined}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
