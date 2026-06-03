import Link from "next/link";
import { DashboardShell, StatCard } from "@/components/dashboard-shell";
import { Icon } from "@/components/ui-icon";
import { courses } from "@/data/courses";

export function StudentDashboard() {
  return (
    <>
      <div id="overview">
        <p className="section-label">Keep growing</p>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.05em]">Good evening, Alya.</h1>
        <p className="mt-2 text-sm text-slate-500">A little progress every day adds up. Pick up where you left off.</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="book" label="Enrolled courses" value="8" detail="+2 this month" />
        <StatCard icon="check" label="Completed lessons" value="126" detail="82% progress" />
        <StatCard icon="award" label="Certificates earned" value="4" detail="+1 new" />
        <StatCard icon="clock" label="Learning hours" value="48h" detail="+6h this week" />
      </div>
      <section id="continue" className="mt-8">
        <div className="flex items-center justify-between"><h2 className="text-lg font-black">Continue learning</h2><Link href="#" className="text-xs font-black text-blue-600">View all</Link></div>
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          {courses.slice(0, 2).map((course, index) => (
            <article className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row" key={course.slug}>
              <div className={`grid h-32 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${course.accent} sm:w-40`}><Icon name={course.icon as "code"} className="size-10 text-white" /></div>
              <div className="flex-1">
                <p className="text-[10px] font-black uppercase tracking-wider text-blue-600">{course.category}</p>
                <h3 className="mt-2 text-sm font-black">{course.title}</h3>
                <p className="mt-2 text-xs text-slate-400">Next: {index ? "Working with design systems" : "Routing in Next.js"}</p>
                <div className="mt-4 flex items-center justify-between text-[11px] font-bold"><span className="text-slate-500">Course progress</span><span className="text-blue-600">{index ? "42" : "68"}%</span></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400 ${index ? "w-2/5" : "w-2/3"}`} /></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="courses" className="mt-8 grid gap-5 xl:grid-cols-[1fr_300px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-base font-black">Your weekly activity</h2><div className="mt-6 flex h-32 items-end justify-between gap-3">{[35, 55, 42, 80, 68, 95, 48].map((height, index) => <div className="flex flex-1 flex-col items-center gap-2" key={index}><span className="w-full max-w-8 rounded-t-md bg-gradient-to-t from-blue-600 to-sky-400" style={{ height }} /><span className="text-[10px] font-bold text-slate-400">{["M","T","W","T","F","S","S"][index]}</span></div>)}</div></div>
        <div className="rounded-2xl bg-slate-950 p-5 text-white"><span className="grid size-10 place-items-center rounded-xl bg-blue-600 text-blue-100"><Icon name="award" /></span><h2 className="mt-5 text-base font-black">One step closer!</h2><p className="mt-2 text-xs leading-6 text-slate-400">Finish your current course and unlock a new certificate.</p></div>
      </section>
    </>
  );
}

export function LectureDashboard() {
  return (
    <>
      <div id="overview" className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="section-label">Instructor space</p><h1 className="mt-2 text-3xl font-black tracking-[-0.05em]">Welcome back, Sarah.</h1><p className="mt-2 text-sm text-slate-500">Your students are moving forward. Here is the latest.</p></div>
        <button className="rounded-full bg-blue-600 px-5 py-3 text-xs font-black text-white">+ Create new course</button>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="book" label="Published courses" value="12" detail="+2 drafts" />
        <StatCard icon="users" label="Total students" value="18.6K" detail="+12.5%" />
        <StatCard icon="wallet" label="Total revenue" value="Rp 48M" detail="+18.2%" />
        <StatCard icon="star" label="Average rating" value="4.9" detail="238 reviews" />
      </div>
      <section id="courses" className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between"><h2 className="text-lg font-black">Your courses</h2><Link href="#" className="text-xs font-black text-blue-600">Manage courses</Link></div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="text-slate-400"><tr><th className="pb-4">Course</th><th>Students</th><th>Rating</th><th>Revenue</th><th>Status</th></tr></thead>
            <tbody className="font-semibold text-slate-600">{courses.slice(0, 4).map((course, index) => <tr className="border-t border-slate-100" key={course.slug}><td className="py-4 font-bold text-slate-800">{course.title}</td><td>{course.students}</td><td>{course.rating}</td><td>Rp {[12, 8, 6, 4][index]}M</td><td><span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black text-emerald-600">Published</span></td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export function AdminDashboard() {
  return (
    <>
      <div id="overview"><p className="section-label">Platform overview</p><h1 className="mt-2 text-3xl font-black tracking-[-0.05em]">Admin dashboard</h1><p className="mt-2 text-sm text-slate-500">Monitor Learnova activity and keep the learning experience healthy.</p></div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon="users" label="Total users" value="24.8K" detail="+14.2%" />
        <StatCard icon="book" label="Active courses" value="524" detail="+28 new" />
        <StatCard icon="wallet" label="Transactions" value="3,842" detail="+9.8%" />
        <StatCard icon="chart" label="Platform revenue" value="Rp 182M" detail="+21.4%" />
      </div>
      <section id="approvals" className="mt-8 grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between"><h2 className="text-lg font-black">Course approval queue</h2><Link href="#" className="text-xs font-black text-blue-600">View all</Link></div>
          <div className="mt-4 space-y-2">{courses.slice(2, 6).map((course) => <div className="flex items-center gap-3 rounded-xl border border-slate-100 p-3" key={course.slug}><span className={`grid size-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${course.accent}`}><Icon name={course.icon as "code"} className="size-4 text-white" /></span><div className="min-w-0 flex-1"><p className="truncate text-xs font-black">{course.title}</p><p className="mt-1 text-[10px] text-slate-400">{course.instructor}</p></div><button className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-black text-emerald-600">Review</button></div>)}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-lg font-black">Recent activity</h2><div className="mt-5 space-y-5">{["New instructor application received", "Course payment completed", "New course submitted for review", "Certificate issued to student"].map((item, index) => <div className="flex gap-3" key={item}><span className={`mt-1 size-2 shrink-0 rounded-full ${["bg-blue-500","bg-emerald-500","bg-violet-500","bg-amber-500"][index]}`} /><div><p className="text-xs font-bold">{item}</p><p className="mt-1 text-[10px] text-slate-400">{index + 2} minutes ago</p></div></div>)}</div></div>
      </section>
    </>
  );
}

export function StudentDashboardPage() {
  return (
    <DashboardShell role="student">
      <StudentDashboard />
    </DashboardShell>
  );
}

export function LectureDashboardPage() {
  return (
    <DashboardShell role="lecture">
      <LectureDashboard />
    </DashboardShell>
  );
}

export function AdminDashboardPage() {
  return (
    <DashboardShell role="admin">
      <AdminDashboard />
    </DashboardShell>
  );
}
