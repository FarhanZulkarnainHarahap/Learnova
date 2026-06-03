import Link from "next/link";
import { CourseCard } from "../components/course-card";
import { Icon } from "../components/ui-icon";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { categories, featuredCourses } from "../data/courses";

const stats = [
  ["12K+", "Active Students"],
  ["500+", "Premium Courses"],
  ["120+", "Expert Instructors"],
  ["95%", "Completion Rate"],
];

const benefits = [
  ["video", "Learn at your pace", "Get lifetime access to digestible video lessons and learn whenever inspiration strikes."],
  ["award", "Earn certificates", "Complete a course, prove your new skills, and share a certificate worth celebrating."],
  ["users", "Learn from experts", "Study practical skills with mentors who bring real industry experience to class."],
];

const instructors = [
  ["Sarah Wijaya", "Web Development", "12 courses", "SW", "bg-blue-100 text-blue-700"],
  ["Kevin Hartono", "Product Design", "8 courses", "KH", "bg-violet-100 text-violet-700"],
  ["Nadia Putri", "Digital Marketing", "10 courses", "NP", "bg-amber-100 text-amber-700"],
  ["Rizky Ananda", "Data Science", "7 courses", "RA", "bg-emerald-100 text-emerald-700"],
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <section className="relative overflow-hidden bg-slate-50">
        <div className="absolute -left-40 top-28 size-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute right-0 top-0 size-96 rounded-full bg-violet-200/30 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-18 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <div className="relative">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 shadow-sm">
              <span className="size-2 rounded-full bg-blue-500" /> Learn. Grow. Succeed.
            </p>
            <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-[-0.055em] text-slate-900 sm:text-6xl">
              Unlock your potential. <span className="text-blue-600">Learn without limits.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Master in-demand skills with expert-led courses designed to help you grow, create, and move your career forward.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard/student" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-700">
                View student dashboard <Icon name="arrow" className="size-4" />
              </Link>
              <Link href="/auth/register" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600">
                <span className="grid size-5 place-items-center rounded-full bg-blue-50 text-blue-600"><Icon name="play" className="size-3" /></span>
                Start learning free
              </Link>
            </div>
            <div className="mt-9 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["AS", "RN", "KP", "DV"].map((name, index) => (
                  <span className={`grid size-9 place-items-center rounded-full border-2 border-white text-[9px] font-black ${["bg-violet-200 text-violet-700", "bg-amber-200 text-amber-700", "bg-emerald-200 text-emerald-700", "bg-blue-200 text-blue-700"][index]}`} key={name}>{name}</span>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 text-amber-400">{Array.from({ length: 5 }).map((_, index) => <Icon name="star" className="size-3.5 fill-current" key={index} />)}</div>
                <p className="mt-1 text-xs text-slate-500"><b className="text-slate-700">4.9/5</b> from 10,000+ learners</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-lg md:block">
            <div className="absolute -left-9 top-20 rounded-2xl bg-white p-3 shadow-xl shadow-slate-900/10">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-emerald-100 text-emerald-600"><Icon name="award" /></span>
                <div><p className="text-xs font-bold">Certificate earned!</p><p className="text-[11px] text-slate-400">UI/UX Design Masterclass</p></div>
              </div>
            </div>
            <div className="ml-auto w-[88%] rounded-[2rem] bg-slate-900 p-2 shadow-2xl shadow-slate-900/25">
              <div className="overflow-hidden rounded-[1.55rem] bg-white">
                <div className="flex items-center justify-between bg-slate-50 px-5 py-3">
                  <span className="text-[10px] font-black tracking-widest text-blue-600">LEARNOVA</span>
                  <div className="flex gap-1"><span className="size-1.5 rounded-full bg-slate-300" /><span className="size-1.5 rounded-full bg-slate-300" /><span className="size-1.5 rounded-full bg-slate-300" /></div>
                </div>
                <div className="relative grid h-64 place-items-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-blue-600">
                  <div className="absolute -right-9 top-8 size-36 rounded-full border border-white/10" />
                  <div className="absolute -bottom-20 left-8 size-48 rounded-full bg-blue-400/25 blur-2xl" />
                  <button aria-label="Play introduction" className="relative grid size-16 place-items-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur transition hover:scale-105">
                    <Icon name="play" className="ml-1 size-7 fill-current" />
                  </button>
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="mb-2 flex justify-between text-[10px] font-bold text-white"><span>Introduction to React</span><span>04:18</span></div>
                    <div className="h-1 overflow-hidden rounded-full bg-white/20"><div className="h-full w-2/3 rounded-full bg-blue-400" /></div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-blue-600">Web Development</p>
                  <h3 className="mt-2 font-black text-slate-900">React & Next.js Masterclass</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">Continue your journey and build production-ready applications.</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600">Course progress</span><span className="text-xs font-black text-blue-600">68%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-600 to-sky-400" /></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-5 rounded-2xl bg-white p-4 shadow-xl shadow-slate-900/10">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-blue-100 text-blue-600"><Icon name="users" /></span>
                <div><p className="text-lg font-black">12K+</p><p className="text-[11px] text-slate-400">Active learners</p></div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:grid-cols-4 lg:px-8">
            {stats.map(([value, label]) => (
              <div className="px-3 py-6 text-center" key={label}>
                <p className="text-2xl font-black tracking-tight text-slate-900">{value}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-label">Explore popular courses</p>
            <h2 className="section-title">Learn skills that move you forward.</h2>
            <p className="section-copy">Choose from courses built by experts and loved by ambitious learners.</p>
          </div>
          <Link href="/auth/register" className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">Create account <Icon name="arrow" className="size-4" /></Link>
        </div>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category, index) => <button className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold ${index === 0 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600"}`} key={category}>{category}</button>)}
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCourses.map((course) => <CourseCard course={course} key={course.slug} />)}
        </div>
      </section>

      <section id="benefits" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label text-blue-400">A better way to grow</p>
            <h2 className="section-title text-white">Everything you need to keep learning.</h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">Learnova makes skill-building focused, flexible, and rewarding from your first lesson to your next big milestone.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {benefits.map(([icon, title, body]) => (
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-blue-500/50 hover:bg-slate-900/70" key={title}>
                <span className="grid size-12 place-items-center rounded-xl bg-blue-600/15 text-blue-400"><Icon name={icon as "video"} /></span>
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="instructors" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-label">Meet your mentors</p>
          <h2 className="section-title">Learn from people who do the work.</h2>
          <p className="section-copy mx-auto">Our instructors bring practical insight from the industry into every lesson.</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map(([name, expertise, courses, initials, color]) => (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5" key={name}>
              <span className={`mx-auto grid size-20 place-items-center rounded-full text-xl font-black ${color}`}>{initials}</span>
              <h3 className="mt-4 font-bold text-slate-900">{name}</h3>
              <p className="mt-1 text-xs font-bold text-blue-600">{expertise}</p>
              <p className="mt-3 text-xs text-slate-400">{courses} · 4.9 rating</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-14 text-center text-white sm:px-12">
          <div className="absolute -left-10 -top-16 size-52 rounded-full border border-white/10" />
          <div className="absolute -bottom-20 right-8 size-64 rounded-full border border-white/10" />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100">Start your journey today</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Ready to unlock your potential?</h2>
            <p className="mt-4 text-sm leading-7 text-blue-100">Join thousands of learners building the skills they need to take their next step.</p>
            <Link href="/auth/register" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-black text-blue-600 transition hover:bg-blue-50">Create free account <Icon name="arrow" className="size-4" /></Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
