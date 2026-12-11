/**
 * DEMO DATA for the public dashboard previews. Every person, email, order and
 * number here is fictional. Emails use the reserved example.com domain.
 * Status vocabularies mirror the Learnova API (UserStatus, CourseStatus,
 * PaymentStatus) so the UI can later be wired to real responses.
 */

export const personas = {
  student: { name: "Alya Fadhila", initials: "AF", role: "Siswa" },
  lecture: { name: "Sarah Wijaya", initials: "SW", role: "Instruktur" },
  admin: { name: "Admin demo", initials: "AD", role: "Admin" },
} as const;

/* ---------- Student ---------- */

export type EnrollmentState = "berjalan" | "selesai";

export type Enrollment = {
  slug: string;
  title: string;
  category: string;
  state: EnrollmentState;
  progress: number;
  module: string;
  nextLesson?: string;
  nextLessonMinutes?: number;
  lastActivity: string;
};

export const enrollments: Enrollment[] = [
  {
    slug: "pengembangan-web-modern",
    title: "Pengembangan Web Modern dengan React dan Next.js",
    category: "Pengembangan",
    state: "berjalan",
    progress: 68,
    module: "Modul 3 · Routing dan data",
    nextLesson: "Routing dinamis dengan params",
    nextLessonMinutes: 12,
    lastActivity: "Kemarin",
  },
  {
    slug: "desain-ui-ux-praktis",
    title: "Desain UI/UX Praktis: Riset sampai Prototipe",
    category: "Desain",
    state: "berjalan",
    progress: 42,
    module: "Modul 4 · Wireframe",
    nextLesson: "Menyusun hierarki konten",
    nextLessonMinutes: 10,
    lastActivity: "3 hari lalu",
  },
  {
    slug: "analisis-data-python",
    title: "Analisis Data dengan Python lewat Proyek Nyata",
    category: "Data",
    state: "berjalan",
    progress: 9,
    module: "Modul 1 · Menyiapkan notebook",
    nextLesson: "Membaca file CSV dengan pandas",
    nextLessonMinutes: 15,
    lastActivity: "2 minggu lalu",
  },
  {
    slug: "strategi-pemasaran-digital",
    title: "Strategi Pemasaran Digital untuk Bisnis Kecil",
    category: "Pemasaran",
    state: "selesai",
    progress: 100,
    module: "Semua modul selesai",
    lastActivity: "Selesai 12 Nov 2026",
  },
  {
    slug: "dasar-manajemen-produk",
    title: "Dasar Manajemen Produk",
    category: "Bisnis",
    state: "selesai",
    progress: 100,
    module: "Semua modul selesai",
    lastActivity: "Selesai 2 Okt 2026",
  },
];

export const upcomingLessons = [
  { title: "Routing dinamis dengan params", minutes: 12 },
  { title: "Mengambil data di Server Component", minutes: 14 },
  { title: "Status loading dan error", minutes: 8 },
];

export const studentSummary = { lessonsDone: 64, minutesThisWeek: 185 };

/* ---------- Instructor ---------- */

export type CourseStatus = "PUBLISHED" | "DRAFT" | "PENDING";

export type InstructorCourse = {
  id: string;
  title: string;
  category: string;
  status: CourseStatus;
  modules: number;
  lessons: number;
  students: number | null;
  updated: string;
};

export const instructorCourses: InstructorCourse[] = [
  { id: "c1", title: "Pengembangan Web Modern dengan React dan Next.js", category: "Pengembangan", status: "PUBLISHED", modules: 8, lessons: 42, students: 412, updated: "8 Des 2026" },
  { id: "c2", title: "TypeScript untuk Proyek Tim", category: "Pengembangan", status: "PUBLISHED", modules: 6, lessons: 30, students: 187, updated: "21 Nov 2026" },
  { id: "c3", title: "Dasar Git dan Kolaborasi Kode", category: "Pengembangan", status: "PUBLISHED", modules: 4, lessons: 18, students: 96, updated: "3 Okt 2026" },
  { id: "c4", title: "Pengujian Aplikasi Web dengan Playwright", category: "Pengembangan", status: "PENDING", modules: 5, lessons: 24, students: null, updated: "10 Des 2026" },
  { id: "c5", title: "Aksesibilitas Web untuk Developer", category: "Pengembangan", status: "DRAFT", modules: 3, lessons: 9, students: null, updated: "9 Des 2026" },
  { id: "c6", title: "Performa Next.js di Produksi", category: "Pengembangan", status: "DRAFT", modules: 1, lessons: 2, students: null, updated: "28 Nov 2026" },
];

export const teachingTasks = [
  { course: "Aksesibilitas Web untuk Developer", task: "Modul 3 belum punya pelajaran pratinjau.", tone: "warning" as const },
  { course: "Performa Next.js di Produksi", task: "Baru 2 pelajaran; tambahkan modul sebelum mengajukan tinjauan.", tone: "warning" as const },
  { course: "Pengujian Aplikasi Web dengan Playwright", task: "Menunggu tinjauan admin sejak 10 Des 2026.", tone: "info" as const },
];

/* ---------- Admin ---------- */

export type UserStatus = "ACTIVE" | "PENDING" | "SUSPENDED";
export type Role = "STUDENT" | "INSTRUCTOR" | "ADMIN";

export const pendingInstructors = [
  { id: "i1", name: "Bima Santoso", email: "bima.santoso@example.com", registered: "11 Des 2026" },
  { id: "i2", name: "Citra Lestari", email: "citra.lestari@example.com", registered: "10 Des 2026" },
  { id: "i3", name: "Fajar Nugroho", email: "fajar.n@example.com", registered: "7 Des 2026" },
];

export const pendingCourses = [
  { id: "p1", title: "Pengujian Aplikasi Web dengan Playwright", instructor: "Sarah Wijaya", lessons: 24, submitted: "10 Des 2026" },
  { id: "p2", title: "Copywriting untuk Media Sosial", instructor: "Nadia Putri", lessons: 19, submitted: "9 Des 2026" },
];

/** Mirrors PaymentStatus; a partial refund stays PAID with refundedIdr > 0. */
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "CANCELED" | "EXPIRED" | "REFUNDED";

export type Payment = {
  orderId: string;
  student: string;
  course: string;
  amountIdr: number;
  refundedIdr: number;
  status: PaymentStatus;
  createdAt: string;
};

export const payments: Payment[] = [
  { orderId: "LNV-2612-0148", student: "Raka Pratama", course: "Pengembangan Web Modern", amountIdr: 299000, refundedIdr: 0, status: "PENDING", createdAt: "11 Des 2026, 09.12" },
  { orderId: "LNV-2612-0147", student: "Dewi Anggraini", course: "Analisis Data dengan Python", amountIdr: 349000, refundedIdr: 0, status: "PAID", createdAt: "11 Des 2026, 08.40" },
  { orderId: "LNV-2612-0145", student: "Yusuf Hakim", course: "Desain UI/UX Praktis", amountIdr: 249000, refundedIdr: 0, status: "FAILED", createdAt: "10 Des 2026, 21.05" },
  { orderId: "LNV-2612-0142", student: "Maria Kristina", course: "Dasar Manajemen Produk", amountIdr: 229000, refundedIdr: 100000, status: "PAID", createdAt: "10 Des 2026, 14.30" },
  { orderId: "LNV-2612-0139", student: "Andi Saputra", course: "Strategi Pemasaran Digital", amountIdr: 199000, refundedIdr: 199000, status: "REFUNDED", createdAt: "9 Des 2026, 16.22" },
  { orderId: "LNV-2612-0137", student: "Putri Ayu", course: "Aplikasi Mobile dengan React Native", amountIdr: 329000, refundedIdr: 0, status: "EXPIRED", createdAt: "9 Des 2026, 10.02" },
  { orderId: "LNV-2612-0136", student: "Raka Pratama", course: "Desain UI/UX Praktis", amountIdr: 249000, refundedIdr: 0, status: "PENDING", createdAt: "8 Des 2026, 19.47" },
  { orderId: "LNV-2612-0131", student: "Siti Rahma", course: "Pengembangan Web Modern", amountIdr: 299000, refundedIdr: 0, status: "CANCELED", createdAt: "8 Des 2026, 11.15" },
];

export const users: { id: string; name: string; email: string; role: Role; status: UserStatus; joined: string }[] = [
  { id: "u1", name: "Dewi Anggraini", email: "dewi.a@example.com", role: "STUDENT", status: "ACTIVE", joined: "2 Des 2026" },
  { id: "u2", name: "Bima Santoso", email: "bima.santoso@example.com", role: "INSTRUCTOR", status: "PENDING", joined: "11 Des 2026" },
  { id: "u3", name: "Sarah Wijaya", email: "sarah.w@example.com", role: "INSTRUCTOR", status: "ACTIVE", joined: "14 Jun 2026" },
  { id: "u4", name: "Yusuf Hakim", email: "yusuf.hakim@example.com", role: "STUDENT", status: "SUSPENDED", joined: "30 Sep 2026" },
  { id: "u5", name: "Raka Pratama", email: "raka.p@example.com", role: "STUDENT", status: "ACTIVE", joined: "5 Nov 2026" },
  { id: "u6", name: "Citra Lestari", email: "citra.lestari@example.com", role: "INSTRUCTOR", status: "PENDING", joined: "10 Des 2026" },
];
