import Link from "next/link";
import { Icon } from "@/components/ui-icon";
import { Logo } from "@/components/site-header";

const content = {
  login: {
    title: "Welcome back",
    description: "Continue building skills that take you further.",
    button: "Log in to Learnova",
    foot: "New to Learnova?",
    footLink: "Create an account",
    href: "/auth/register",
  },
  register: {
    title: "Start learning today",
    description: "Create your account and unlock your potential.",
    button: "Create free account",
    foot: "Already have an account?",
    footLink: "Log in",
    href: "/auth/login",
  },
};

export default async function AuthPage({ params }: { params: Promise<{ mode: string }> }) {
  const { mode } = await params;
  const isInstructor = mode === "register-instructor";
  const isRegister = mode === "register" || isInstructor;
  const page = content[isRegister ? "register" : "login"];

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[.95fr_1.05fr]">
      <section className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:block">
        <div className="absolute -left-20 top-24 size-72 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="absolute -bottom-20 right-0 size-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative flex h-full flex-col">
          <Logo inverse />
          <div className="my-auto max-w-lg">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-400">Learn without limits</p>
            <h1 className="mt-5 text-5xl font-black leading-tight tracking-[-0.06em]">Your next skill is closer than you think.</h1>
            <p className="mt-6 text-sm leading-7 text-slate-400">Join a learning community that turns curiosity into momentum, one practical lesson at a time.</p>
            <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 backdrop-blur">
              <div className="flex items-center gap-1 text-amber-400">{Array.from({ length: 5 }).map((_, index) => <Icon name="star" className="size-4 fill-current" key={index} />)}</div>
              <p className="mt-4 text-sm leading-7 text-slate-300">&ldquo;Learnova gave me a clear path to turn my interest in design into a portfolio I am proud to share.&rdquo;</p>
              <p className="mt-4 text-xs font-bold text-white">— Alya, Product Designer</p>
            </div>
          </div>
          <p className="text-xs text-slate-600">© 2026 Learnova</p>
        </div>
      </section>

      <section className="flex items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden"><Logo /></div>
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs font-bold text-slate-500 transition hover:text-blue-600">← Back to home</Link>
          <h2 className="text-3xl font-black tracking-[-0.05em] text-slate-900">{isInstructor ? "Teach on Learnova" : page.title}</h2>
          <p className="mt-3 text-sm text-slate-500">{isInstructor ? "Apply as an instructor and share your expertise." : page.description}</p>
          <form className="mt-8 space-y-4">
            {isRegister && (
              <label className="block text-xs font-bold text-slate-700">
                Full name
                <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-medium outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="Your full name" />
              </label>
            )}
            <label className="block text-xs font-bold text-slate-700">
              Email address
              <input type="email" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-medium outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="name@email.com" />
            </label>
            {isInstructor && (
              <label className="block text-xs font-bold text-slate-700">
                Primary expertise
                <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-medium outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="e.g. Web Development" />
              </label>
            )}
            <label className="block text-xs font-bold text-slate-700">
              Password
              <input type="password" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm font-medium outline-none transition placeholder:text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100" placeholder="••••••••" />
            </label>
            {!isRegister && <div className="flex justify-end"><Link href="#" className="text-xs font-bold text-blue-600">Forgot password?</Link></div>}
            <button className="w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">{isInstructor ? "Submit instructor application" : page.button}</button>
          </form>
          <div className="my-6 flex items-center gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-300"><span className="h-px flex-1 bg-slate-200" />or continue with<span className="h-px flex-1 bg-slate-200" /></div>
          <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50">
            <span className="text-base font-black text-blue-600">G</span> Continue with Google
          </button>
          <p className="mt-7 text-center text-xs text-slate-500">{page.foot} <Link href={page.href} className="font-black text-blue-600">{page.footLink}</Link></p>
          {!isRegister && <Link href="/auth/register-instructor" className="mt-3 block text-center text-xs font-bold text-slate-400 hover:text-blue-600">Apply as an instructor</Link>}
        </div>
      </section>
    </main>
  );
}
