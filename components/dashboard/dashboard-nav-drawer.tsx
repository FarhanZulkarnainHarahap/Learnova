"use client";

import { useState, type ReactNode } from "react";
import { Drawer } from "../ui/drawer";
import { Icon } from "../ui-icon";

/** Mobile/tablet dashboard navigation (below 1024px). */
export function DashboardNavDrawer({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-dashboard"
        aria-label="Buka navigasi dashboard"
        onClick={() => setOpen(true)}
        className="press -ml-2 grid size-10 shrink-0 place-items-center rounded-md text-ink hover:bg-surface-sunken lg:hidden"
      >
        <Icon name="menu" />
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} labelledBy="menu-dashboard-judul" className="bg-surface-sunken">
        <div
          id="menu-dashboard"
          className="flex h-full flex-col px-3 py-5"
          onClick={(event) => {
            // Following a link (including in-page anchors) closes the drawer.
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <div className="mb-6 flex items-center justify-between px-2">
            <p id="menu-dashboard-judul" className="text-lg font-bold text-ink">
              {title}
            </p>
            <button
              type="button"
              aria-label="Tutup navigasi"
              onClick={() => setOpen(false)}
              className="press grid size-10 place-items-center rounded-md text-ink hover:bg-surface"
            >
              <Icon name="x" />
            </button>
          </div>
          {children}
        </div>
      </Drawer>
    </>
  );
}
