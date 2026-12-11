import type { IconName } from "@/components/ui-icon";

/**
 * DEMO CONTENT. Six sample courses used by the public preview. They are not
 * records from the Learnova API and must stay labelled as demo wherever shown.
 * Prices are whole rupiah, matching the API's pricing unit.
 */
export type CourseCategory = "Pengembangan" | "Desain" | "Data" | "Bisnis" | "Pemasaran";
export type CourseLevel = "Pemula" | "Menengah" | "Lanjutan";

export type Course = {
  slug: string;
  title: string;
  instructor: string;
  category: CourseCategory;
  level: CourseLevel;
  modules: number;
  lessons: number;
  durationMinutes: number;
  priceIdr: number;
  icon: IconName;
  summary: string;
};

export const categories: CourseCategory[] = ["Pengembangan", "Desain", "Data", "Bisnis", "Pemasaran"];

export const courses: Course[] = [
  {
    slug: "pengembangan-web-modern",
    title: "Pengembangan Web Modern dengan React dan Next.js",
    instructor: "Sarah Wijaya",
    category: "Pengembangan",
    level: "Pemula",
    modules: 8,
    lessons: 42,
    durationMinutes: 1104,
    priceIdr: 299000,
    icon: "code",
    summary: "Dari HTML dan CSS sampai aplikasi Next.js yang terhubung ke API, dikerjakan per proyek kecil.",
  },
  {
    slug: "desain-ui-ux-praktis",
    title: "Desain UI/UX Praktis: Riset sampai Prototipe",
    instructor: "Kevin Hartono",
    category: "Desain",
    level: "Menengah",
    modules: 7,
    lessons: 36,
    durationMinutes: 858,
    priceIdr: 249000,
    icon: "pen",
    summary: "Proses desain yang bisa diulang: wawancara pengguna, alur, wireframe, dan uji prototipe.",
  },
  {
    slug: "strategi-pemasaran-digital",
    title: "Strategi Pemasaran Digital untuk Bisnis Kecil",
    instructor: "Nadia Putri",
    category: "Pemasaran",
    level: "Pemula",
    modules: 6,
    lessons: 28,
    durationMinutes: 646,
    priceIdr: 199000,
    icon: "chart",
    summary: "Menyusun tujuan kampanye, memilih kanal, dan membaca metrik tanpa tersesat di angka.",
  },
  {
    slug: "analisis-data-python",
    title: "Analisis Data dengan Python lewat Proyek Nyata",
    instructor: "Rizky Ananda",
    category: "Data",
    level: "Menengah",
    modules: 9,
    lessons: 48,
    durationMinutes: 1272,
    priceIdr: 349000,
    icon: "database",
    summary: "Membersihkan, menjelajahi, dan memvisualisasikan data dengan pandas dan notebook.",
  },
  {
    slug: "dasar-manajemen-produk",
    title: "Dasar Manajemen Produk",
    instructor: "Maya Santoso",
    category: "Bisnis",
    level: "Pemula",
    modules: 6,
    lessons: 32,
    durationMinutes: 755,
    priceIdr: 229000,
    icon: "briefcase",
    summary: "Memahami masalah pengguna, menyusun prioritas, dan menulis roadmap yang bisa dipertanggungjawabkan.",
  },
  {
    slug: "aplikasi-mobile-react-native",
    title: "Aplikasi Mobile dengan React Native",
    instructor: "Dimas Pratama",
    category: "Pengembangan",
    level: "Lanjutan",
    modules: 8,
    lessons: 40,
    durationMinutes: 1060,
    priceIdr: 329000,
    icon: "phone",
    summary: "Navigasi, penyimpanan lokal, dan integrasi API untuk aplikasi Android dan iOS.",
  },
];

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} j ${rest} m` : `${hours} jam`;
}

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

/** Case-insensitive match on title, instructor, category and summary. */
export function filterCourses(list: Course[], query: string, category: CourseCategory | "Semua") {
  const needle = query.trim().toLocaleLowerCase("id-ID");
  return list.filter((course) => {
    if (category !== "Semua" && course.category !== category) return false;
    if (!needle) return true;
    return [course.title, course.instructor, course.category, course.summary]
      .join(" ")
      .toLocaleLowerCase("id-ID")
      .includes(needle);
  });
}
