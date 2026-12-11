"use client";

import Link from "next/link";
import { useState } from "react";
import { CurrencySelect } from "./currency/currency-select";
import { Drawer } from "./ui/drawer";
import { buttonClass } from "./ui/button";
import { Icon } from "./ui-icon";

type NavLink = { readonly href: string; readonly label: string };

export function SiteNavDrawer({ links }: { links: readonly NavLink[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-situs"
        aria-label="Buka menu"
        onClick={() => setOpen(true)}
        className="press grid size-10 place-items-center rounded-md text-ink hover:bg-surface-sunken md:hidden"
      >
        <Icon name="menu" />
      </button>
      <Drawer open={open} onClose={close} labelledBy="menu-situs-judul" className="bg-paper">
        <div id="menu-situs" className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <p id="menu-situs-judul" className="text-lg font-bold text-ink">
              Menu
            </p>
            <button
              type="button"
              aria-label="Tutup menu"
              onClick={close}
              className="press grid size-10 place-items-center rounded-md text-ink hover:bg-surface-sunken"
            >
              <Icon name="x" />
            </button>
          </div>
          <nav aria-label="Navigasi utama" className="mt-6">
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    className="flex h-12 items-center rounded-md px-3 text-base font-semibold text-ink hover:bg-surface-sunken"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 grid gap-2 border-t border-line pt-6">
            <Link href="/auth/login" onClick={close} className={buttonClass("secondary", "lg")}>
              Masuk
            </Link>
            <Link href="/auth/register" onClick={close} className={buttonClass("primary", "lg")}>
              Buat akun
            </Link>
          </div>
          <div className="mt-auto pt-6">
            <CurrencySelect id="mata-uang-menu" />
          </div>
        </div>
      </Drawer>
    </>
  );
}
