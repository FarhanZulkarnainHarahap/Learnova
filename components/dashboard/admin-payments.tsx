"use client";

import { useState } from "react";
import { payments, type PaymentStatus } from "@/data/demo-dashboard";
import { formatPrice } from "@/lib/currency";
import { Button } from "../ui/button";
import { DataTable } from "../ui/data-table";
import { EmptyState } from "../ui/empty-state";
import { Segmented } from "../ui/segmented";
import { PaymentStatusBadge, paymentStatusLabel } from "./status";

type Filter = PaymentStatus | "ALL";
const filters: PaymentStatus[] = ["PENDING", "PAID", "FAILED", "REFUNDED", "EXPIRED", "CANCELED"];

/** Admin amounts are always exact rupiah: no display-currency conversion here. */
export function AdminPayments() {
  const [status, setStatus] = useState<Filter>("ALL");
  const rows = payments.filter((payment) => status === "ALL" || payment.status === status);

  return (
    <>
      <Segmented
        legend="Status pembayaran"
        hideLegend
        value={status}
        onChange={setStatus}
        options={[
          { value: "ALL" as Filter, label: "Semua", count: payments.length },
          ...filters.map((value) => ({ value: value as Filter, label: paymentStatusLabel[value], count: payments.filter((p) => p.status === value).length })),
        ]}
      />
      <p className="sr-only" aria-live="polite">
        {rows.length} transaksi ditampilkan
      </p>
      <div className="mt-4">
        <DataTable
          caption="Transaksi pembayaran (data demo)"
          rows={rows}
          rowKey={(row) => row.orderId}
          columns={[
            { key: "order", header: "Order", primary: true, cell: (row) => <span className="tabular">{row.orderId}</span> },
            { key: "course", header: "Kursus", cell: (row) => row.course },
            { key: "student", header: "Siswa", cell: (row) => row.student },
            {
              key: "amount",
              header: "Jumlah",
              align: "right",
              cell: (row) => (
                <>
                  {formatPrice(row.amountIdr, "IDR")}
                  {row.refundedIdr > 0 && <span className="block text-[0.8125rem] text-ink-subtle">refund {formatPrice(row.refundedIdr, "IDR")}</span>}
                </>
              ),
            },
            { key: "status", header: "Status", cell: (row) => <PaymentStatusBadge payment={row} /> },
            { key: "time", header: "Dibuat", cell: (row) => <span className="whitespace-nowrap">{row.createdAt}</span> },
          ]}
          empty={
            <EmptyState
              title="Tidak ada transaksi dengan status ini"
              action={
                <Button variant="secondary" onClick={() => setStatus("ALL")}>
                  Tampilkan semua
                </Button>
              }
            />
          }
        />
      </div>
    </>
  );
}
