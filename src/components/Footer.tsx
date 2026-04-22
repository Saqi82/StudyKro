import { Link } from "react-router-dom";
import { Download, ArrowRight, BookOpenCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mobileAppDownload } from "@/lib/mobileApp";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { to: "/", label: "Home" },
    { to: "/summarizer", label: "Summarizer" },
    { to: "/flashcards", label: "Flashcards" },
    { to: "/quiz", label: "Quiz" },
    { to: "/studyplan", label: "Study Plan" },
    { to: "/examtips", label: "Exam Tips" },
    { to: "/about", label: "About" },
  ];

  return (
    <footer className="mt-16 border-t border-border/20 bg-background/70 backdrop-blur-sm">
      <div className="container max-w-6xl py-14">
        <div className="mb-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
          <div>
            <Link to="/" className="mb-4 flex items-center gap-3 font-display text-lg font-bold">
              <img src="/favicon.png" alt="StudyKro logo" className="h-11 w-11 rounded-[14px] bg-white/80 p-1.5 object-contain shadow-sm" />
              <div className="flex flex-col leading-none">
                <span className="gradient-text">StudyKro</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">A calmer way to study</span>
              </div>
            </Link>
            <p className="max-w-md text-sm text-muted-foreground">
              StudyKro turns heavy study sessions into smaller, more teachable steps: summarize, review, test, plan, and prepare with more confidence.
            </p>
            <div className="paper-panel mt-5 flex items-start gap-3 px-4 py-4">
              <BookOpenCheck className="mt-1 h-5 w-5 text-primary" />
              <div>
                <p className="font-display text-base font-semibold">Why this matters</p>
                <p className="text-sm text-muted-foreground">When the workflow feels gentle, learners stick with it longer. That is part of the product, not decoration.</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-display font-semibold">OUR TOOLS</h4>
            <ul className="space-y-2">
              {links.slice(1, 6).map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                    <ArrowRight className="h-3.5 w-3.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-display font-semibold">More</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  About
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/saqi82/StudyKro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Contact
                </a>
              </li>
            </ul>
            <div className="mt-5">
              {mobileAppDownload.isConfigured ? (
                <Button asChild className="w-full sm:w-auto">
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
                <Button disabled className="w-full sm:w-auto">
                  <Download className="h-4 w-4" />
                  Get our app
                </Button>
              )}
              {!mobileAppDownload.isConfigured && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Connect this button with `VITE_ANDROID_APP_URL` after your APK is ready.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/20 pt-6 md:flex-row">
          <p className="text-xs text-muted-foreground">Copyright {currentYear} StudyKro. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Built to feel steady, clear, and encouraging on every screen.</p>
        </div>
      </div>
    </footer>
  );
}
