"use client";

import { useState } from "react";
import { users, type Role } from "@/data/demo-dashboard";
import { DataTable } from "../ui/data-table";
import { Segmented } from "../ui/segmented";
import { UserStatusBadge, roleLabel } from "./status";

type Filter = Role | "ALL";

export function AdminUsers() {
  const [role, setRole] = useState<Filter>("ALL");
  const rows = users.filter((user) => role === "ALL" || user.role === role);

  return (
    <>
      <Segmented
        legend="Peran"
        hideLegend
        value={role}
        onChange={setRole}
        options={[
          { value: "ALL" as Filter, label: "Semua", count: users.length },
          { value: "STUDENT" as Filter, label: "Siswa", count: users.filter((u) => u.role === "STUDENT").length },
          { value: "INSTRUCTOR" as Filter, label: "Instruktur", count: users.filter((u) => u.role === "INSTRUCTOR").length },
        ]}
      />
      <p className="sr-only" aria-live="polite">
        {rows.length} pengguna ditampilkan
      </p>
      <div className="mt-4">
        <DataTable
          caption="Pengguna (data demo)"
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            { key: "name", header: "Nama", primary: true, cell: (row) => row.name },
            { key: "email", header: "Email", cell: (row) => row.email },
            { key: "role", header: "Peran", cell: (row) => roleLabel[row.role] },
            { key: "status", header: "Status", cell: (row) => <UserStatusBadge status={row.status} /> },
            { key: "joined", header: "Bergabung", cell: (row) => <span className="whitespace-nowrap">{row.joined}</span> },
          ]}
          empty={null}
        />
      </div>
    </>
  );
}
