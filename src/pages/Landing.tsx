import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, Layers, ClipboardList, Calendar, Target, Sparkles, BookOpen, Rocket, ArrowRight, Download, NotebookPen, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageWrapper from "@/components/PageWrapper";
import { mobileAppDownload } from "@/lib/mobileApp";

const features = [
  {
    icon: FileText,
    title: "Notes Summarizer",
    desc: "Paste lecture notes and get a calmer, more teachable version with key points, definitions, and formulas.",
    why: "Best when your notes feel dense and you need a first pass before revision.",
    to: "/summarizer",
  },
  {
    icon: Layers,
    title: "Flashcard Generator",
    desc: "Turn long material into quick prompts you can revisit in spare moments.",
    why: "Useful for active recall when rereading is no longer enough.",
    to: "/flashcards",
  },
  {
    icon: ClipboardList,
    title: "Quiz Generator",
    desc: "Build practice quizzes with explanations so mistakes teach you something.",
    why: "Helpful when you want a confidence check before the real exam.",
    to: "/quiz",
  },
  {
    icon: Calendar,
    title: "Study Plan",
    desc: "Create a steady day-by-day rhythm around your exam date and energy.",
    why: "Good for turning vague pressure into a real schedule.",
    to: "/studyplan",
  },
  {
    icon: Target,
    title: "Exam Predictor",
    desc: "Spot likely themes, weak areas, and last-minute priorities before test day.",
    why: "Great for narrowing focus when time is short.",
    to: "/examtips",
  },
];

const steps = [
  { icon: Sparkles, title: "Choose a Tool", desc: "Pick the chapter that matches the kind of help you need right now." },
  { icon: BookOpen, title: "Add Your Material", desc: "Paste notes or describe the topic so the app can guide the next step." },
  { icon: Rocket, title: "Learn With Momentum", desc: "Review the output, use the teaching cues, and keep moving forward." },
];

export default function Landing() {
  return (
    <PageWrapper>
      <section className="py-6 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-[28px] border border-border/20 gradient-hero px-5 py-8 text-left text-white soft-shadow sm:px-8 md:px-10 md:py-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(240,195,138,0.32),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.12),transparent_28%)]" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.18fr_0.82fr]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/82">
                In smart ways to study, not more tools to use
              </span>
              <div className="mt-5 flex items-center gap-4">
                <img src="/favicon.png" alt="StudyKro logo" className="h-16 w-16 rounded-[1.4rem] bg-white/90 p-2 object-contain shadow-lg sm:h-20 sm:w-20" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/65">StudyKro</p>
                  <h1 className="mt-2 max-w-3xl text-4xl font-display font-bold tracking-tight sm:text-5xl md:text-[3.7rem]">
                    Study sessions that feel more like a guided lesson than a stress spiral.
                  </h1>
                </div>
              </div>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                StudyKro helps learners move from raw notes to real understanding with summaries, flashcards, quizzes, plans, and exam guidance that explain why each next step matters.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/78">
                <span className="rounded-full border border-white/15 bg-white/8 px-4 py-2">Warm, accessible palette</span>
                <span className="rounded-full border border-white/15 bg-white/8 px-4 py-2">Guided study flow</span>
                <span className="rounded-full border border-white/15 bg-white/8 px-4 py-2">Presentation refresh only</span>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-white px-7 font-semibold text-slate-900 hover:bg-white/90">
                  <Link to="/summarizer">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/25 bg-white/5 text-white hover:bg-white/10">
                  <Link to="/about" className="inline-flex items-center gap-2">
                    Meet the team
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                {mobileAppDownload.isConfigured ? (
                  <Button asChild size="lg" variant="outline" className="border-[#d5b87b]/70 bg-[#d5b87b] text-[#103937] hover:bg-[#e1c58f] hover:text-[#103937]">
                    <a
                      href={mobileAppDownload.url}
                      target={mobileAppDownload.isExternal ? "_blank" : undefined}
                      rel={mobileAppDownload.isExternal ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Get our app
                    </a>
                  </Button>
                ) : (
                  <Button size="lg" variant="outline" disabled className="border-white/20 bg-white/5 text-white/75">
                    <Download className="h-4 w-4" />
                    Get our app
                  </Button>
                )}
                <p className="text-sm text-white/72">
                  {mobileAppDownload.isConfigured
                    ? ""
                    : `Add VITE_ANDROID_APP_URL or upload the APK to ${mobileAppDownload.fallbackPath} to enable this button.`}
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="mx-auto max-w-sm rounded-[2rem] border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <div className="rounded-[1.7rem] bg-[#f7f1e7] p-4 text-slate-900 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <img src="/favicon.png" alt="StudyKro icon" className="h-11 w-11 rounded-2xl bg-white p-1 object-contain shadow-sm" />
                    <div>
                      <p className="font-display text-lg font-bold">StudyKro</p>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#6b8f89]">Strat learning today</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7b6b55]">Why learners start here</p>
                      <p className="mt-2 text-sm text-slate-600">The interface gives you a first foothold: understand the material, then practice it, then plan the next pass.</p>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-2xl bg-[#103937] px-3 py-4 text-center text-white">
                        <p className="text-lg font-bold">5</p>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-white/70">Chapters</p>
                      </div>
                      <div className="rounded-2xl bg-white px-3 py-4 text-center shadow-sm">
                        <p className="text-lg font-bold text-[#103937]">Kind</p>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">Feedback</p>
                      </div>
                      <div className="rounded-2xl bg-[#d5b87b] px-3 py-4 text-center text-[#103937]">
                        <p className="text-lg font-bold">AA</p>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#103937]/70">Contrast</p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-dashed border-[#d5b87b] bg-[#fff8eb] px-4 py-3 text-sm text-[#5d5546]">
                      Small teaching cue: every tool includes a short explanation near the action so the screen supports learning, not just clicks.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="py-12">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="note-label">OUR TOOLS</p>
            <h2 className="mt-3 text-3xl font-display font-bold">Five tools, each designed around a real study moment.</h2>
          </div>
          {/* <p className="max-w-xl text-sm text-muted-foreground">The cards lean slightly in rhythm instead of sitting in a sterile grid, so the page feels authored by a person rather than stamped out by a dashboard kit.</p> */}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
          <motion.div key={feature.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + index * 0.05 }}>
              <Link
                to={feature.to}
                className="group block h-full rounded-[20px] border border-border/20 bg-card/88 p-6 card-shadow transition-all hover:-translate-y-1 hover:border-primary/30 hover:elevated-shadow"
                style={{ transform: `rotate(${index % 2 === 0 ? -0.35 : 0.25}deg)` }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mb-2 text-lg font-display font-semibold transition-colors group-hover:text-primary">{feature.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{feature.desc}</p>
                <div className="mt-4 rounded-[14px] bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">Why this matters:</span> {feature.why}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="mb-8 text-center">
          <p className="note-label">How the flow teaches</p>
          <h2 className="mt-3 text-3xl font-display font-bold">A study rhythm that builds confidence in small steps.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="rounded-[24px] border border-border/20 bg-card/88 p-6 text-center card-shadow"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg">
                <step.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <div className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Step {index + 1}</div>
              <h3 className="mb-1 font-display font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 py-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="paper-panel px-6 py-7">
          <p className="note-label">Built with educational DNA</p>
          <h2 className="mt-4 text-3xl font-display font-bold">The interface keeps whispering the next helpful thing.</h2>
          <p className="mt-3 helper-copy">
            Instead of leaving learners alone with a form, the refreshed layout adds context, “why this matters” cues, and warmer states so the product teaches before the AI result even arrives.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[16px] bg-muted/55 p-4">
              <NotebookPen className="h-5 w-5 text-primary" />
              <p className="mt-3 font-display font-semibold">Context before action</p>
              <p className="micro-note mt-1">Each page explains what to paste, when to use the tool, and what kind of output to expect.</p>
            </div>
            <div className="rounded-[16px] bg-muted/55 p-4">
              <WandSparkles className="h-5 w-5 text-accent" />
              <p className="mt-3 font-display font-semibold">Emotion before utility</p>
              <p className="micro-note mt-1">Warm surfaces, paper-like texture, and soft motion make the opening seconds feel calmer.</p>
            </div>
          </div>
        </div>
        <div className="paper-panel px-6 py-7">
          <p className="note-label">A quick starting path</p>
          <ol className="mt-4 space-y-4">
            <li className="flex gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/12 font-semibold text-primary">1</span>
              <div>
                <p className="font-display font-semibold">Start with the Summarizer</p>
                <p className="micro-note">It reduces overload and gives the rest of the tools better raw material.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/12 font-semibold text-primary">2</span>
              <div>
                <p className="font-display font-semibold">Move to Flashcards or Quiz</p>
                <p className="micro-note">That shift turns passive reading into active recall.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/12 font-semibold text-primary">3</span>
              <div>
                <p className="font-display font-semibold">Finish with a Plan or Exam Tips</p>
                <p className="micro-note">The final step helps learners decide what deserves attention next.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </PageWrapper>
  );
}
