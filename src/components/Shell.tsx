import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import logoAsset from "@/assets/brand/ishara-logo.png.asset.json";

export function AmbientGlows() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-primary/20 blur-[70px]" />
      <div className="absolute top-1/3 -left-24 h-64 w-64 rounded-full bg-accent/30 blur-[70px]" />
      <div className="absolute bottom-10 right-0 h-56 w-56 rounded-full bg-primary/10 blur-[60px]" />
    </div>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center" aria-label="إشارة — الصفحة الرئيسية">
      <img
        src={logoAsset.url}
        alt="إشارة | ISHARA"
        className="h-16 w-auto object-contain md:h-20"
      />
    </Link>
  );
}

const navItems = [
  { to: "/", icon: "⌂", label: "الرئيسية" },
  { to: "/subjects", icon: "▤", label: "المواد" },
  { to: "/videos", icon: "▶", label: "فيديو" },
  { to: "/dictionary", icon: "", label: "القاموس" },
  { to: "/assistant", icon: "✦", label: "المساعد" },
  { to: "/dashboard", icon: "◔", label: "حسابي" },
];

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="relative min-h-screen">
      <AmbientGlows />
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {[
              { to: "/subjects", label: "المواد" },
              { to: "/videos", label: "الفيديوهات" },
              { to: "/dictionary", label: "قاموس الإشارة" },
              { to: "/letters", label: "الحروف والأرقام" },
              { to: "/assistant", label: "مساعد إشارة" },
              { to: "/accessibility", label: "إمكانية الوصول" },
              { to: "/about", label: "لماذا إشارة؟" },
            ].map((i) => (
              <Link
                key={i.to}
                to={i.to}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                activeProps={{ className: "text-primary bg-primary/10" }}
              >
                {i.label}
              </Link>
            ))}
          </nav>
          <Link to="/dashboard" className="btn-primary !px-4 !py-2 text-sm">
            ابدأ رحلة التعلم
          </Link>
        </div>
      </header>
      <main className="pb-24 md:pb-10">{children}</main>
      <footer className="mb-20 border-t border-border/60 px-4 py-5 text-center text-xs text-muted-foreground md:mb-0">
        جميع حقوق الموقع محفوظة لدى عبد الرحمن باتيس
      </footer>
      {/* Bottom nav for mobile */}
      <nav className="fixed inset-x-0 bottom-0 z-40 md:hidden">
        <div className="glass-strong mx-3 mb-3 flex items-center justify-around rounded-2xl px-2 py-2">
          {navItems.map((i) => {
            const active = pathname === i.to;
            return (
              <Link
                key={i.to}
                to={i.to}
                className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[10px] font-bold transition-colors ${
                  active ? "bg-primary/15 text-primary" : "text-muted-foreground"
                }`}
              >
                {i.icon && <span className="text-base leading-none">{i.icon}</span>}
                <span>{i.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function ProgressRing({
  value,
  size = 80,
  stroke = 7,
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90" width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity={0.12} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--primary)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * value) / 100}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <span className="text-sm font-extrabold">{label ?? `${value}٪`}</span>
    </div>
  );
}

export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h2>
      {sub && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">{sub}</p>}
    </div>
  );
}

export function YouTubeEmbed({ id, title, large }: { id: string; title: string; large?: boolean }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl outline-1 outline-border ${large ? "aspect-video" : "aspect-video"}`}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&cc_load_policy=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
