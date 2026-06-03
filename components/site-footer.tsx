import Link from "next/link";
import { Logo } from "./site-header";

const links = {
  Platform: ["Browse Courses", "Learning Paths", "Certificates", "For Business"],
  Company: ["About Us", "Our Instructors", "Careers", "Contact"],
  Support: ["Help Center", "FAQ", "Privacy Policy", "Terms"],
};

export function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-8">
        <div>
          <Logo inverse />
          <p className="mt-5 max-w-xs text-sm leading-7">
            Build skills that matter with expert-led courses and a learning experience designed for momentum.
          </p>
        </div>
        {Object.entries(links).map(([title, items]) => (
          <div key={title}>
            <h3 className="mb-4 text-sm font-bold text-white">{title}</h3>
            <div className="space-y-3 text-sm">
              {items.map((item) => <Link href="#" key={item} className="block transition hover:text-white">{item}</Link>)}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs">© 2026 Learnova. Learn without limits.</div>
    </footer>
  );
}
