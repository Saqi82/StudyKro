import { Link } from "react-router-dom";
import { Brain } from "lucide-react";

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
    <footer className="border-t bg-card/50 backdrop-blur-sm mt-12">
      <div className="container max-w-4xl py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg mb-2">
              <Brain className="h-5 w-5 text-primary" />
              <span className="gradient-text">StudyMind AI</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your smart study companion powered by AI.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-sm mb-4">Tools</h4>
            <ul className="space-y-2">
              {links.slice(1, 6).map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Additional Links */}
          <div>
            <h4 className="font-display font-semibold text-sm mb-4">More</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/studymindai/studymind"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@studymindai.com"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {currentYear} StudyMind AI. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Powered by AI • Made with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
