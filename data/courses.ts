export type Course = {
  slug: string;
  title: string;
  instructor: string;
  role: string;
  category: string;
  level: string;
  lessons: number;
  duration: string;
  rating: string;
  students: string;
  price: string;
  oldPrice?: string;
  badge?: string;
  accent: string;
  icon: string;
  description: string;
};

export const categories = [
  "All Courses",
  "Development",
  "UI/UX Design",
  "Business",
  "Data Science",
  "Marketing",
];

export const courses: Course[] = [
  {
    slug: "complete-web-development-bootcamp",
    title: "The Complete Web Development Bootcamp",
    instructor: "Sarah Wijaya",
    role: "Senior Web Developer",
    category: "Development",
    level: "Beginner",
    lessons: 42,
    duration: "18h 24m",
    rating: "4.9",
    students: "12.4k",
    price: "Rp 299K",
    oldPrice: "Rp 599K",
    badge: "Bestseller",
    accent: "from-blue-600 via-indigo-500 to-cyan-400",
    icon: "code",
    description:
      "Build modern, responsive web applications from scratch with HTML, CSS, JavaScript, React, and Next.js.",
  },
  {
    slug: "ui-ux-design-masterclass",
    title: "UI/UX Design Masterclass: From Zero to Hero",
    instructor: "Kevin Hartono",
    role: "Product Designer",
    category: "UI/UX Design",
    level: "Intermediate",
    lessons: 36,
    duration: "14h 18m",
    rating: "4.8",
    students: "8.2k",
    price: "Rp 249K",
    oldPrice: "Rp 499K",
    badge: "Popular",
    accent: "from-violet-600 via-purple-500 to-fuchsia-400",
    icon: "pen",
    description:
      "Learn a practical design process, create delightful interfaces, and develop a portfolio that stands out.",
  },
  {
    slug: "digital-marketing-strategy",
    title: "Digital Marketing Strategy for Modern Business",
    instructor: "Nadia Putri",
    role: "Growth Strategist",
    category: "Marketing",
    level: "Beginner",
    lessons: 28,
    duration: "10h 46m",
    rating: "4.9",
    students: "6.8k",
    price: "Rp 199K",
    oldPrice: "Rp 399K",
    accent: "from-amber-500 via-orange-500 to-rose-400",
    icon: "chart",
    description:
      "Create a measurable growth strategy and turn campaign insights into meaningful business results.",
  },
  {
    slug: "data-science-python",
    title: "Data Science with Python: Real World Projects",
    instructor: "Rizky Ananda",
    role: "Data Scientist",
    category: "Data Science",
    level: "Intermediate",
    lessons: 48,
    duration: "21h 12m",
    rating: "4.7",
    students: "5.6k",
    price: "Rp 349K",
    oldPrice: "Rp 649K",
    badge: "New",
    accent: "from-teal-600 via-emerald-500 to-lime-400",
    icon: "database",
    description:
      "Analyze data confidently with Python, practical notebooks, and projects inspired by real product teams.",
  },
  {
    slug: "product-management-fundamentals",
    title: "Product Management Fundamentals",
    instructor: "Maya Santoso",
    role: "Product Lead",
    category: "Business",
    level: "Beginner",
    lessons: 32,
    duration: "12h 35m",
    rating: "4.8",
    students: "4.9k",
    price: "Rp 229K",
    accent: "from-sky-600 via-blue-500 to-indigo-400",
    icon: "briefcase",
    description:
      "Understand product thinking, roadmap planning, and user research through hands-on case studies.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development with React Native",
    instructor: "Dimas Pratama",
    role: "Mobile Engineer",
    category: "Development",
    level: "Advanced",
    lessons: 40,
    duration: "17h 40m",
    rating: "4.7",
    students: "3.7k",
    price: "Rp 329K",
    accent: "from-slate-700 via-blue-600 to-cyan-400",
    icon: "phone",
    description:
      "Ship polished mobile experiences with React Native, navigation, local storage, and API integration.",
  },
];

export const featuredCourses = courses.slice(0, 4);

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
