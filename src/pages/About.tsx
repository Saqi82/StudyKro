import { motion } from "framer-motion";
import { Users, Heart, Code, Award } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Saqib & his team",
    role: "Lead Developer & Founder",
    description: "Full-stack developers building AI-powered educational tools with a strong focus on learner clarity.",
    icon: Code,
  },
];

const teamStats = [
  { label: "Organization", value: "TEVTA" },
  { label: "Program", value: "Computer Information Technology" },
  { label: "Focus", value: "EdTech Innovation" },
];

export default function About() {
  return (
    <PageWrapper>
      <section className="py-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <p className="note-label">Our story</p>
          <h1 className="mt-4 text-4xl font-display font-bold md:text-5xl">About StudyKro</h1>
          <p className="mx-auto mb-8 mt-4 max-w-3xl text-lg text-muted-foreground">
            StudyKro is built to make studying feel more guided, more human, and less overwhelming. The product sits at the meeting point of educational care, practical AI, and a strong belief that interface tone shapes learner confidence.
          </p>
        </motion.div>
      </section>

      <section className="py-12">
        <h2 className="mb-8 text-center text-2xl font-display font-bold">Meet the Team</h2>
        <div className="mx-auto grid max-w-2xl gap-6 md:grid-cols-1">
          {teamMembers.map((member, index) => {
            const IconComponent = member.icon;
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className="transition-all hover:elevated-shadow">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl gradient-bg">
                        <IconComponent className="h-7 w-7 text-primary-foreground" />
                      </div>
                      <div className="text-left">
                        <CardTitle className="text-xl">{member.name}</CardTitle>
                        <p className="text-sm font-semibold text-primary">{member.role}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{member.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="py-12">
        <h2 className="mb-8 text-center text-2xl font-display font-bold">Organization & Program</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {teamStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="paper-panel p-6 text-center transition-all hover:elevated-shadow"
            >
              <h3 className="mb-2 text-sm font-semibold text-primary">{stat.label}</h3>
              <p className="text-2xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="paper-panel p-8"
          >
            <div className="mb-4 flex gap-4">
              <Heart className="h-6 w-6 flex-shrink-0 text-primary" />
              <div>
                <h3 className="mb-2 font-display font-bold">Our Mission</h3>
                <p className="leading-relaxed text-muted-foreground">
                  To help students learn with more confidence by offering AI-powered study tools that feel intuitive, accessible, and emotionally supportive. We believe good educational design reduces overwhelm before it increases performance.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto grid max-w-3xl gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="paper-panel p-6"
          >
            <Award className="mb-3 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-display font-bold">Innovation-Driven</h3>
            <p className="text-sm text-muted-foreground">
              We use AI to reduce study friction, not to add more noise. Every tool is meant to move learners one step closer to clarity.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="paper-panel p-6"
          >
            <Users className="mb-3 h-8 w-8 text-primary" />
            <h3 className="mb-2 font-display font-bold">Community Focused</h3>
            <p className="text-sm text-muted-foreground">
              Built by learners and builders who care about practical study habits, not just flashy results screens.
            </p>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
