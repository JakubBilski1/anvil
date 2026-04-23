"use client";

import {
  Activity,
  ArrowRight,
  Award,
  Bot,
  BrainCircuit,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock,
  Crown,
  Dumbbell,
  Flame,
  Hammer,
  Heart,
  Infinity as InfinityIcon,
  Layers,
  LineChart,
  Link2,
  Moon,
  Rocket,
  Salad,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  Users,
  Watch,
  Zap,
} from "lucide-react";
import {
  ButtonHTMLAttributes,
  FormEvent,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  forwardRef,
  useEffect,
  useState,
} from "react";

/* -------------------------------------------------------------------------- */
/*                                  Utilities                                 */
/* -------------------------------------------------------------------------- */

function cn(...classes: Array<string | undefined | false | null>) {
  return classes.filter(Boolean).join(" ");
}

/* -------------------------------------------------------------------------- */
/*                              UI Primitives                                 */
/* -------------------------------------------------------------------------- */

type ButtonVariant = "primary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold tracking-tight rounded-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950 disabled:pointer-events-none disabled:opacity-50";

    const variants: Record<ButtonVariant, string> = {
      primary:
        "bg-orange-600 text-white shadow-[0_0_0_1px_rgba(234,88,12,0.6)_inset,0_10px_40px_-10px_rgba(234,88,12,0.6)] hover:bg-orange-500 hover:shadow-[0_0_0_1px_rgba(249,115,22,0.8)_inset,0_18px_50px_-10px_rgba(234,88,12,0.8)] active:translate-y-px",
      ghost:
        "bg-transparent text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:hover:text-white",
      outline:
        "border border-zinc-200 bg-white text-zinc-700 hover:border-orange-600/60 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-200 dark:hover:text-white",
    };

    const sizes: Record<ButtonSize, string> = {
      sm: "h-9 px-3 text-sm",
      md: "h-11 px-5 text-sm",
      lg: "h-12 px-6 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-md border border-zinc-200 bg-white px-4 text-sm text-zinc-950 placeholder:text-zinc-400",
        "dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-white dark:placeholder:text-zinc-500",
        "transition-colors duration-200 focus:border-orange-600/60 focus:outline-none focus:ring-2 focus:ring-orange-600/20",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-zinc-200/80 bg-white/80 backdrop-blur-sm",
        "dark:border-zinc-800/80 dark:bg-zinc-900/60",
        interactive &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-orange-600/40 hover:bg-white hover:shadow-[0_20px_60px_-20px_rgba(234,88,12,0.25)] dark:hover:bg-zinc-900",
        className
      )}
      {...props}
    />
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-orange-600/30 bg-orange-600/10 px-3 py-1 text-xs font-medium tracking-wider text-orange-600 uppercase dark:text-orange-400">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
      </span>
      {children}
    </span>
  );
}

function PhoneFrame({
  children,
  statusLabel = "Anvil",
  className,
}: {
  children: ReactNode;
  statusLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[280px] rounded-[2.4rem] border-[10px] border-zinc-900 bg-zinc-900 p-0 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.04)_inset] dark:border-zinc-950 dark:shadow-[0_30px_60px_-20px_rgba(234,88,12,0.15),0_0_0_1px_rgba(255,255,255,0.04)_inset]",
        className
      )}
    >
      <div aria-hidden className="absolute -left-[12px] top-16 h-10 w-[3px] rounded-l bg-zinc-800 dark:bg-zinc-900" />
      <div aria-hidden className="absolute -left-[12px] top-32 h-16 w-[3px] rounded-l bg-zinc-800 dark:bg-zinc-900" />
      <div aria-hidden className="absolute -right-[12px] top-24 h-14 w-[3px] rounded-r bg-zinc-800 dark:bg-zinc-900" />

      <div className="relative overflow-hidden rounded-[1.7rem] bg-white dark:bg-zinc-950">
        <div aria-hidden className="absolute left-1/2 top-1.5 z-10 flex h-5 w-24 -translate-x-1/2 items-center justify-center rounded-full bg-zinc-900 dark:bg-black">
          <div className="h-1 w-1 rounded-full bg-zinc-700 dark:bg-zinc-800" />
        </div>

        <div className="flex items-center justify-between px-5 pb-1 pt-2 text-[10px] font-semibold tabular-nums text-zinc-950 dark:text-white">
          <span>9:41</span>
          <span className="flex items-center gap-1 text-zinc-500">
            <span className="block h-1.5 w-1.5 rounded-full bg-zinc-500" />
            <span className="block h-1.5 w-2 rounded-full bg-zinc-500" />
            <span className="block h-1.5 w-2.5 rounded-full bg-zinc-500" />
          </span>
        </div>

        <div className="flex items-center justify-between border-b border-zinc-100 px-4 pb-2 pt-1 dark:border-zinc-900">
          <div className="flex items-center gap-1.5">
            <div className="flex h-4 w-4 items-center justify-center rounded-sm bg-gradient-to-br from-orange-500 to-orange-700">
              <Hammer className="h-2.5 w-2.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
              {statusLabel}
            </span>
          </div>
          <div className="text-[10px] text-zinc-400 dark:text-zinc-600">●●●</div>
        </div>

        <div className="bg-white px-4 py-4 dark:bg-zinc-950">
          {children}
        </div>
      </div>
    </div>
  );
}

function SoloModeScreen() {
  return (
    <>
      {/* Readiness + AI tag */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="text-[9px] uppercase tracking-widest text-zinc-400 dark:text-zinc-600">Today · AI-generated</div>
          <div className="text-sm font-semibold text-zinc-950 dark:text-white">Pull Day — Block 3</div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-orange-600/10 px-2 py-1 text-[9px] font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-500">
          <BrainCircuit className="h-2.5 w-2.5" />
          AI
        </div>
      </div>

      {/* Readiness score */}
      <div className="mb-3 rounded-md border border-zinc-100 bg-zinc-50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/60">
        <div className="flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-widest text-zinc-500">Readiness</span>
          <span className="text-[9px] font-semibold text-emerald-500">82 · Green</span>
        </div>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400" style={{ width: "82%" }} />
        </div>
      </div>

      {/* Exercises with AI-suggested load */}
      <div className="space-y-1.5">
        {[
          { name: "Deadlift", sets: "3 × 5 @ 140kg" },
          { name: "Pull-ups", sets: "4 × 6" },
          { name: "Barbell Row", sets: "4 × 8 @ 70kg" },
        ].map((e) => (
          <div key={e.name} className="flex items-center justify-between rounded-md bg-zinc-50 px-2.5 py-1.5 dark:bg-zinc-900/80">
            <span className="text-[11px] font-medium text-zinc-950 dark:text-white">{e.name}</span>
            <span className="text-[10px] text-zinc-500">{e.sets}</span>
          </div>
        ))}
      </div>

      {/* AI coaching tip */}
      <div className="mt-3 flex items-start gap-2 rounded-md border border-orange-600/20 bg-orange-600/5 p-2.5">
        <Sparkles className="mt-0.5 h-3 w-3 flex-shrink-0 text-orange-600 dark:text-orange-500" />
        <div className="text-[10px] leading-relaxed text-zinc-700 dark:text-zinc-300">
          Added +2.5kg to deadlift — last week&apos;s RPE hit 7.5. You&apos;re progressing.
        </div>
      </div>

      {/* Macros row */}
      <div className="mt-3 grid grid-cols-3 gap-1">
        {[
          { label: "Protein", val: "180g" },
          { label: "Carbs", val: "320g" },
          { label: "Fat", val: "85g" },
        ].map((m) => (
          <div key={m.label} className="rounded-md bg-zinc-50 px-2 py-1.5 text-center dark:bg-zinc-900/60">
            <div className="text-[8px] uppercase tracking-widest text-zinc-500">{m.label}</div>
            <div className="text-[10px] font-semibold text-zinc-950 dark:text-white">{m.val}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function CoachLinkedScreen() {
  return (
    <>
      {/* Coach badge */}
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="text-[9px] uppercase tracking-widest text-zinc-400 dark:text-zinc-600">Today · Reviewed</div>
          <div className="text-sm font-semibold text-zinc-950 dark:text-white">Pull Day — Block 3</div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-2.5 w-2.5" />
          Coach ✓
        </div>
      </div>

      {/* Coach note */}
      <div className="mb-3 flex items-start gap-2 rounded-md border border-zinc-100 bg-zinc-50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/60">
        <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-300 to-zinc-400 dark:from-zinc-700 dark:to-zinc-900">
          <Users className="h-2.5 w-2.5 text-white" />
        </div>
        <div>
          <div className="text-[9px] font-semibold text-zinc-950 dark:text-white">Coach M.</div>
          <div className="text-[10px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            Swapped trap bar for conventional — grip work focus.
          </div>
        </div>
      </div>

      {/* Exercises — with coach override marker */}
      <div className="space-y-1.5">
        {[
          { name: "Deadlift", sets: "3 × 5 @ 135kg", overridden: true },
          { name: "Pull-ups", sets: "4 × 6", overridden: false },
          { name: "Barbell Row", sets: "4 × 8 @ 70kg", overridden: false },
        ].map((e) => (
          <div
            key={e.name}
            className={cn(
              "flex items-center justify-between rounded-md px-2.5 py-1.5",
              e.overridden
                ? "bg-orange-600/5 ring-1 ring-orange-600/20"
                : "bg-zinc-50 dark:bg-zinc-900/80"
            )}
          >
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-medium text-zinc-950 dark:text-white">{e.name}</span>
              {e.overridden && (
                <span className="rounded-sm bg-orange-600/20 px-1 py-[1px] text-[8px] font-semibold uppercase text-orange-600 dark:text-orange-500">
                  Coach
                </span>
              )}
            </div>
            <span className="text-[10px] text-zinc-500">{e.sets}</span>
          </div>
        ))}
      </div>

      {/* AI suggestion (awaiting coach) */}
      <div className="mt-3 flex items-start gap-2 rounded-md border border-zinc-200 bg-white p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
        <BrainCircuit className="mt-0.5 h-3 w-3 flex-shrink-0 text-orange-600 dark:text-orange-500" />
        <div className="flex-1">
          <div className="text-[10px] leading-relaxed text-zinc-700 dark:text-zinc-300">
            AI proposes: +2.5kg deadlift next session.
          </div>
          <div className="mt-1 flex items-center gap-1 text-[9px] text-zinc-500">
            <Clock className="h-2.5 w-2.5" />
            Pending coach review
          </div>
        </div>
      </div>
    </>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    setMounted(true);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("anvil-theme", next);
    } catch {}
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-all duration-200 hover:border-orange-600/40 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-400 dark:hover:text-white dark:focus-visible:ring-offset-zinc-950"
    >
      {mounted ? (
        theme === "dark" ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )
      ) : (
        <Sun className="h-4 w-4 opacity-0" />
      )}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Content                                   */
/* -------------------------------------------------------------------------- */

const features = [
  {
    icon: BrainCircuit,
    title: "AI Training Coach",
    description:
      "Personalized programs generated from your goal, experience, schedule, and equipment. Progressive overload without the guesswork.",
  },
  {
    icon: Salad,
    title: "AI Nutrition Engine",
    description:
      "Adaptive meal plans, macros, and recipes. Recalibrates weekly based on your weight, training load, and trajectory — no more static diets.",
  },
  {
    icon: Activity,
    title: "Deep Workout Tracking",
    description:
      "Every rep, set, RPE, and volume. Anvil spots plateaus before you do and proposes the next move — heavier, higher volume, or deload.",
  },
  {
    icon: Camera,
    title: "Smart Calorie Log",
    description:
      "Snap your plate. Anvil estimates macros and logs it in a tap. Barcode scan, voice log, favorites — logging that doesn't fight you.",
  },
] as const;

const stats = [
  { icon: Bot, value: "24/7", label: "AI coach, always on" },
  { icon: Layers, value: "3+ apps", label: "Replaced in one engine" },
  { icon: Link2, value: "OnyxFit", label: "Plugs in out of the box" },
  { icon: Crown, value: "100", label: "Founding spots. Locked forever." },
] as const;

const steps = [
  {
    icon: Target,
    step: "01",
    title: "Define.",
    description:
      "Tell Anvil your goal, timeline, experience, and equipment. Answer a sharp intake — no 40-question quiz. Anvil needs signal, not filler.",
  },
  {
    icon: Dumbbell,
    step: "02",
    title: "Train.",
    description:
      "Follow your generated plan. Log every session in seconds. Anvil watches the trend line — volume, intensity, recovery — and adapts in the background.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Transform.",
    description:
      "Weekly check-ins surface patterns: what's working, what's stalling, what to change. No dashboards to decode — just the next right move.",
  },
] as const;

const secondaryFeatures = [
  {
    icon: Watch,
    title: "Wearable Intelligence",
    description:
      "Whoop, Apple Health, Garmin, Oura. HRV, sleep, stress, and readiness feed Anvil's readiness score and adjust today's session in real time.",
  },
  {
    icon: TrendingUp,
    title: "Adaptive Progressions",
    description:
      "Auto-deload when you're cooked. Auto-overload when you're fresh. No more plate math on bad days — Anvil already did it.",
  },
  {
    icon: LineChart,
    title: "Body Composition Tracking",
    description:
      "Weight trends, measurements, DXA imports, side-by-side photos. The transformation, visualized. Noise filtered, signal surfaced.",
  },
  {
    icon: Flame,
    title: "Habits & Streaks",
    description:
      "Small wins compound. Anvil tracks the habits — hydration, steps, sleep, protein — that make the big PRs inevitable. Streaks that actually matter.",
  },
  {
    icon: Heart,
    title: "Recovery Intelligence",
    description:
      "HRV + sleep + training load = a readiness score that shifts your plan, not just suggests it. Train when you should. Rest when you must.",
  },
  {
    icon: Sparkles,
    title: "Weekly AI Check-in",
    description:
      "Every Sunday, Anvil reviews your week and writes you a coaching note: what improved, what stalled, and the two things to fix next.",
  },
] as const;

const useModes = [
  {
    icon: Bot,
    tag: "Solo Mode",
    title: "Anvil is your coach.",
    description:
      "Full AI-guided training and nutrition. Complete autonomy. Anvil plans, adapts, and holds the line — you just show up and do the work.",
    bullets: [
      "AI-generated training and meal plans",
      "Automatic plan adaptation, weekly",
      "No human in the loop — pure speed",
      "Ideal for self-directed athletes",
    ],
  },
  {
    icon: Users,
    tag: "Coach-Linked Mode",
    title: "Anvil is your assistant.",
    description:
      "Plugged into OnyxFit. Your trainer sees Anvil's suggestions, approves or adjusts, and keeps the final word. You get AI speed + human judgment.",
    bullets: [
      "AI proposes, trainer approves",
      "Shared data with your OnyxFit coach",
      "Coach can override any suggestion",
      "Ideal for athletes who already have a trainer",
    ],
  },
] as const;

const foundingPerks = [
  "Founder pricing locked in — for life.",
  "Lifetime Pro tier included.",
  "Early access to every new AI model we ship.",
  "Direct line to the founders. Shape the roadmap.",
  "Priority AI compute — no throttling, ever.",
  "Exclusive \"Anvil Founding\" profile badge.",
] as const;

const faqs = [
  {
    q: "Is Anvil trying to replace human trainers?",
    a: "No. Anvil replaces the spreadsheet, the macro calculator, the progression formula, and the generic program PDF. If you already have a great coach, plug Anvil in via OnyxFit — the AI accelerates them, not replaces them. If you don't, Anvil is a damn good coach on its own.",
  },
  {
    q: "Can I use Anvil without OnyxFit?",
    a: "Yes. Solo Mode is fully standalone — your plan, your data, your progress, with Anvil as the sole coach. OnyxFit becomes relevant the moment you want a human trainer in the loop.",
  },
  {
    q: "How is Anvil different from Fitbod, Future, or MacroFactor?",
    a: "Fitbod does workout tracking. MacroFactor does nutrition. Future is a human-coach marketplace. Anvil unifies training, nutrition, tracking, and adaptation into one AI engine — and plugs into a human-coach platform (OnyxFit) when you want one. One product, one account, no seams.",
  },
  {
    q: "What's the AI actually doing?",
    a: "Generating your initial plan from intake signals. Adapting weekly based on logged volume, RPE, body weight, HRV, sleep, and adherence. Spotting plateaus and proposing interventions. Writing a weekly coaching note that reads like it came from a human. The AI isn't cosmetic — it's the engine.",
  },
  {
    q: "What data does Anvil need?",
    a: "A sharp intake (goal, experience, equipment, schedule), your logged sessions, body weight, and — if you share them — wearable signals. More data means sharper adaptation. Less data still works; the plan just stays closer to a proven baseline.",
  },
  {
    q: "Is my data private?",
    a: "Non-negotiable. All data encrypted in transit and at rest. Never sold. Never used to train models outside your account without explicit consent. Export or delete anytime.",
  },
  {
    q: "What will it cost?",
    a: "Public pricing announced at launch. Founding 100 members lock in founder pricing — permanently below public rates — plus a lifetime Pro tier.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/*                               Page Sections                                */
/* -------------------------------------------------------------------------- */

function Nav() {
  return (
    <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
      <a href="#" className="flex items-center gap-2 text-zinc-950 dark:text-white">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-orange-700 shadow-[0_8px_24px_-8px_rgba(234,88,12,0.8)]">
          <Hammer className="h-4 w-4 text-white" strokeWidth={2.5} />
        </div>
        <span className="text-lg font-bold tracking-tight">Anvil</span>
        <span className="ml-1 hidden rounded-md border border-zinc-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-500 sm:inline-flex dark:border-zinc-800">
          AI
        </span>
      </a>
      <nav className="hidden items-center gap-8 md:flex">
        <a href="#features" className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
          Features
        </a>
        <a href="#how-it-works" className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
          How It Works
        </a>
        <a href="#modes" className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
          Use Modes
        </a>
        <a href="#onyxfit" className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
          OnyxFit
        </a>
        <a href="#faq" className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white">
          FAQ
        </a>
      </nav>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Join Waitlist
        </Button>
      </div>
    </header>
  );
}

function WaitlistForm({ id, variant = "hero" }: { id?: string; variant?: "hero" | "footer" }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    // Wire up to your backend / email service here.
    setSubmitted(true);
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      className={cn(
        "flex w-full flex-col gap-3 sm:flex-row",
        variant === "hero" ? "max-w-md" : "max-w-lg"
      )}
    >
      <Input
        type="email"
        required
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-label="Email address"
      />
      <Button type="submit" size="lg" className="sm:h-12">
        {submitted ? (
          <>
            <CheckCircle2 className="h-4 w-4" />
            You&apos;re in
          </>
        ) : (
          <>
            Get Early Access
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-orange-600/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-grid" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 md:pb-32 md:pt-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Badge>
            <Zap className="h-3 w-3" />
            Forged in AI. Tempered by iron — Early Access
          </Badge>

          <h1 className="mt-8 text-balance text-5xl font-bold tracking-tight text-zinc-950 sm:text-6xl md:text-7xl dark:text-white">
            AI coaching.{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 bg-clip-text text-transparent dark:from-orange-400 dark:via-orange-500 dark:to-orange-700">
                Sharpened on iron.
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-balance text-lg text-zinc-600 md:text-xl dark:text-zinc-400">
            Anvil is your personal AI training and nutrition engine. Adaptive
            programs, deep tracking, intelligent progressions — built for athletes
            who don&apos;t do half-measures. Solo, or plugged into your OnyxFit
            coach.
          </p>

          <div id="waitlist" className="mt-10 flex w-full flex-col items-center gap-4">
            <WaitlistForm variant="hero" />
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-500">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5" />
                No spam. One message when the forge opens.
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700 sm:inline-block" />
              <span className="flex items-center gap-2 text-orange-600 dark:text-orange-400/90">
                <Crown className="h-3.5 w-3.5" />
                0 / 100 founding spots claimed
              </span>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-600">
            <span>No step-counter gimmicks</span>
            <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span>Iron-tested AI</span>
            <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span>Zero fluff</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative border-t border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center text-center md:items-start md:text-left">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-orange-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-orange-500">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl dark:text-white">
                {value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="relative border-t border-zinc-200 py-24 md:py-32 dark:border-zinc-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-500">
            The AI Engine
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
            Four systems. One intelligent engine.
          </h2>
          <p className="mt-4 text-balance text-zinc-600 md:text-lg dark:text-zinc-400">
            Training, nutrition, tracking, and logging — fused into a single AI
            coach that actually listens, learns, and adapts.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} interactive className="group p-6">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-white text-orange-600 transition-colors duration-300 group-hover:border-orange-600/40 group-hover:text-orange-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-orange-500 dark:group-hover:text-orange-400">
                <Icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {description}
              </p>
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-600/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative border-t border-zinc-200 py-24 md:py-32 dark:border-zinc-900">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.08),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-500">
            How It Works
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
            Three steps from blank slate to PR.
          </h2>
          <p className="mt-4 text-balance text-zinc-600 md:text-lg dark:text-zinc-400">
            No 40-question quiz. No onboarding wizard from hell. Anvil needs
            signal, not filler — and gets you training today.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, step, title, description }, i) => (
            <div key={title} className="relative">
              <Card interactive className="relative h-full p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-orange-600/30 bg-orange-600/10 text-orange-600 dark:text-orange-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="bg-gradient-to-br from-zinc-300 to-zinc-400 bg-clip-text text-4xl font-black text-transparent dark:from-zinc-600 dark:to-zinc-800">
                    {step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-zinc-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {description}
                </p>
              </Card>
              {i < steps.length - 1 && (
                <div className="pointer-events-none absolute left-full top-1/2 z-10 hidden -translate-y-1/2 -translate-x-1/2 md:block">
                  <ArrowRight className="h-5 w-5 text-orange-600/60" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseModes() {
  return (
    <section id="modes" className="relative border-t border-zinc-200 py-24 md:py-32 dark:border-zinc-900">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.08),transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-500">
            Two Modes. One Engine.
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
            Fly solo. Or fly with a coach.
          </h2>
          <p className="mt-4 text-balance text-zinc-600 md:text-lg dark:text-zinc-400">
            Anvil works stand-alone for athletes without a trainer, and as an AI
            co-pilot for athletes who have one. Same engine. Same data. Different
            level of human oversight.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {useModes.map(({ icon: Icon, tag, title, description, bullets }, idx) => (
            <Card key={tag} className="relative p-8 md:p-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-orange-600/10 ring-1 ring-orange-600/30">
                  <Icon className="h-5 w-5 text-orange-600 dark:text-orange-500" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-500">
                  {tag}
                </span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {title}
              </h3>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">{description}</p>
              <ul className="mt-8 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-600 dark:text-orange-500" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Phone mock */}
              <div className="mt-10">
                <PhoneFrame statusLabel={idx === 0 ? "Anvil · Solo" : "Anvil + OnyxFit"}>
                  {idx === 0 ? <SoloModeScreen /> : <CoachLinkedScreen />}
                </PhoneFrame>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeyondBasics() {
  return (
    <section className="relative border-t border-zinc-200 py-24 md:py-32 dark:border-zinc-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-500">
            Beyond the Basics
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
            The intelligence below the surface.
          </h2>
          <p className="mt-4 text-balance text-zinc-600 md:text-lg dark:text-zinc-400">
            What you see: a clean daily session and a simple food log. What
            happens underneath: six systems quietly recalibrating.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-200/80 sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800/80 dark:bg-zinc-800/80">
          {secondaryFeatures.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group relative bg-white p-8 transition-colors duration-300 hover:bg-zinc-50 dark:bg-zinc-950 dark:hover:bg-zinc-900/60"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-50 text-orange-600 transition-all duration-300 group-hover:bg-orange-600/10 group-hover:text-orange-500 dark:bg-zinc-900 dark:text-orange-500 dark:group-hover:text-orange-400">
                <Icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OnyxFitBridge() {
  return (
    <section id="onyxfit" className="relative border-t border-zinc-200 py-24 md:py-32 dark:border-zinc-900">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.08),transparent_70%)]" />

      <div className="mx-auto max-w-6xl px-6">
        <Card className="relative overflow-hidden p-8 md:p-14">
          <div className="pointer-events-none absolute inset-0 bg-grid-dense opacity-70" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-600/30 bg-orange-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                <Link2 className="h-3.5 w-3.5" />
                Sibling Product
              </div>
              <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
                Got a coach?{" "}
                <span className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 bg-clip-text text-transparent dark:from-orange-400 dark:via-orange-500 dark:to-orange-700">
                  OnyxFit + Anvil.
                </span>
              </h2>
              <p className="mt-4 text-balance text-zinc-600 md:text-lg dark:text-zinc-400">
                OnyxFit is the trainer-client platform — programming, chat,
                booking, payments. Anvil is the AI engine. Plugged together, your
                trainer reviews Anvil&apos;s suggestions and keeps the final word.
                You get AI speed with human judgment.
              </p>
              <p className="mt-3 text-sm text-zinc-500">
                One account. Shared data. Same forge.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="md" variant="outline" onClick={() => { /* swap for OnyxFit URL */ }}>
                  Explore OnyxFit
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <span className="text-xs text-zinc-500">
                  Separate product. One login.
                </span>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Users, label: "Trainer-client platform" },
                { icon: Dumbbell, label: "Human-built programs" },
                { icon: Activity, label: "Video form checks" },
                { icon: Hammer, label: "Booking & payments" },
                { icon: Sparkles, label: "Trainer marketplace" },
                { icon: ShieldCheck, label: "One unified login" },
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-lg border border-zinc-200/80 bg-white/60 p-4 dark:border-zinc-800/80 dark:bg-zinc-950/60"
                >
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-orange-600/10 text-orange-600 dark:text-orange-500">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Founding() {
  return (
    <section id="founding" className="relative border-t border-zinc-200 py-24 md:py-32 dark:border-zinc-900">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-5xl px-6">
        <Card className="relative overflow-hidden p-8 md:p-14">
          <div className="pointer-events-none absolute inset-0 bg-grid-dense" />

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-600/30 bg-orange-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                <Crown className="h-3.5 w-3.5" />
                Anvil Founding 100
              </div>
              <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
                First 100 athletes get the lifetime forge.
              </h2>
              <p className="mt-4 text-balance text-zinc-600 md:text-lg dark:text-zinc-400">
                The first 100 users through the door lock in founder pricing,
                lifetime Pro access, and a direct line to the team. Once the 100
                are in, those perks are gone — for good.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-zinc-500">
                  <span>Founding spots claimed</span>
                  <span className="font-semibold text-orange-600 dark:text-orange-400">0 / 100</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-600 to-orange-400"
                    style={{ width: "0%" }}
                  />
                </div>
                <p className="text-xs text-zinc-500">
                  Once the 100 are in, founder pricing is gone. For good.
                </p>
              </div>

              <div className="mt-8">
                <WaitlistForm />
              </div>
            </div>

            <div className="relative">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-500">
                <Award className="h-4 w-4" />
                What you get
              </div>
              <ul className="space-y-3">
                {foundingPerks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-3 rounded-lg border border-zinc-200/80 bg-white/60 p-4 dark:border-zinc-800/80 dark:bg-zinc-950/60"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-600 dark:text-orange-500" />
                    <span className="text-sm text-zinc-800 dark:text-zinc-200">{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-zinc-200/80 last:border-b-0 dark:border-zinc-800/80">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-200 hover:text-orange-600 dark:hover:text-orange-400"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-zinc-950 md:text-lg dark:text-white">
          {q}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 flex-shrink-0 text-zinc-500 transition-transform duration-300",
            open && "rotate-180 text-orange-600 dark:text-orange-500"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-out",
          open ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl text-sm leading-relaxed text-zinc-600 md:text-base dark:text-zinc-400">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  return (
    <section id="faq" className="relative border-t border-zinc-200 py-24 md:py-32 dark:border-zinc-900">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-500">
            Straight Answers
          </p>
          <h2 className="mt-3 text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
            Questions, asked and answered.
          </h2>
        </div>

        <div className="mt-12 rounded-xl border border-zinc-200/80 bg-white px-6 md:px-8 dark:border-zinc-800/80 dark:bg-zinc-900/40">
          {faqs.map((f) => (
            <FAQItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative border-t border-zinc-200 py-24 md:py-32 dark:border-zinc-900">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="mx-auto mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-orange-600/30 bg-orange-600/10">
          <InfinityIcon className="h-5 w-5 text-orange-600 dark:text-orange-500" />
        </div>
        <h2 className="text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
          Be first on the anvil.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-zinc-600 md:text-lg dark:text-zinc-400">
          Early access is limited. Join the waitlist — lock in founder pricing
          and lifetime Pro before the hammer comes down.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <WaitlistForm variant="footer" />
          <p className="text-xs text-zinc-500">
            Launching soon. No credit card. No commitment.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-zinc-200 dark:border-zinc-900">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2 text-zinc-500">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-orange-700">
            <Hammer className="h-3 w-3 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold text-zinc-950 dark:text-white">Anvil</span>
          <span className="text-xs text-zinc-400 dark:text-zinc-600">· Companion to OnyxFit.</span>
        </div>
        <p className="text-xs text-zinc-400 dark:text-zinc-600">
          © {new Date().getFullYear()} Anvil. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Page                                    */
/* -------------------------------------------------------------------------- */

export default function Page() {
  return (
    <main className="min-h-screen bg-white font-sans text-zinc-950 antialiased transition-colors duration-300 selection:bg-orange-600/30 selection:text-orange-100 dark:bg-zinc-950 dark:text-white">
      <Nav />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <UseModes />
      <BeyondBasics />
      <OnyxFitBridge />
      <Founding />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  );
}
