import type { CourseStatus, Payment, Role, UserStatus } from "@/data/demo-dashboard";
import { Badge } from "../ui/badge";

/** Indonesian labels for the API's status enums. Status is always text + dot. */
export const courseStatusLabel: Record<CourseStatus, string> = {
  PUBLISHED: "Terbit",
  DRAFT: "Draf",
  PENDING: "Menunggu tinjauan",
};

export function CourseStatusBadge({ status }: { status: CourseStatus }) {
  const tone = status === "PUBLISHED" ? "success" : status === "PENDING" ? "warning" : "neutral";
  return (
    <Badge tone={tone} dot>
      {courseStatusLabel[status]}
    </Badge>
  );
}

export const paymentStatusLabel: Record<Payment["status"], string> = {
  PENDING: "Menunggu",
  PAID: "Lunas",
  FAILED: "Gagal",
  CANCELED: "Dibatalkan",
  EXPIRED: "Kedaluwarsa",
  REFUNDED: "Dikembalikan",
};

export function PaymentStatusBadge({ payment }: { payment: Payment }) {
  const { status } = payment;
  const tone = status === "PAID" ? "success" : status === "PENDING" ? "warning" : status === "FAILED" ? "danger" : "neutral";
  const partial = status === "PAID" && payment.refundedIdr > 0;
  return (
    <Badge tone={partial ? "info" : tone} dot>
      {partial ? "Lunas · refund sebagian" : paymentStatusLabel[status]}
    </Badge>
  );
}

export const userStatusLabel: Record<UserStatus, string> = { ACTIVE: "Aktif", PENDING: "Menunggu persetujuan", SUSPENDED: "Ditangguhkan" };
export const roleLabel: Record<Role, string> = { STUDENT: "Siswa", INSTRUCTOR: "Instruktur", ADMIN: "Admin" };

export function UserStatusBadge({ status }: { status: UserStatus }) {
  const tone = status === "ACTIVE" ? "success" : status === "PENDING" ? "warning" : "danger";
  return (
    <Badge tone={tone} dot>
      {userStatusLabel[status]}
    </Badge>
  );
}
