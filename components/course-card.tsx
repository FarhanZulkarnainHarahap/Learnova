import Link from "next/link";
import type { Course } from "@/data/courses";
import { Icon } from "./ui-icon";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/8">
      <Link href="/auth/register" className={`relative flex h-44 overflow-hidden bg-gradient-to-br ${course.accent} p-5`}>
        <div className="absolute -right-8 -top-8 size-28 rounded-full border border-white/20 bg-white/10" />
        <div className="absolute -bottom-12 right-10 size-32 rounded-full border border-white/20 bg-white/10" />
        <div className="absolute bottom-5 right-5 rounded-2xl border border-white/20 bg-white/15 p-4 text-white backdrop-blur">
          <Icon name={course.icon as "code"} className="size-10" />
        </div>
        {course.badge && (
          <span className="relative self-start rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-800">
            {course.badge}
          </span>
        )}
      </Link>
      <div className="p-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-600">{course.category}</p>
        <Link href="/auth/register" className="line-clamp-2 text-lg font-bold leading-snug text-slate-900 transition hover:text-blue-600">
          {course.title}
        </Link>
        <p className="mt-3 text-sm text-slate-500">{course.instructor}</p>
        <div className="mt-4 flex items-center gap-3 border-b border-slate-100 pb-4 text-xs text-slate-500">
          <span className="flex items-center gap-1 text-amber-500"><Icon name="star" className="size-3.5 fill-current" />{course.rating}</span>
          <span>{course.students} students</span>
          <span>{course.lessons} lessons</span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <strong className="text-lg text-slate-900">{course.price}</strong>
            {course.oldPrice && <span className="ml-2 text-xs text-slate-400 line-through">{course.oldPrice}</span>}
          </div>
          <Link href="/auth/register" aria-label={`View ${course.title}`} className="rounded-full bg-blue-50 p-2 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
            <Icon name="arrow" className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
