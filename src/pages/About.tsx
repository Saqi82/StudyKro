import { motion } from "framer-motion";
import { Users, Heart, Code, Award } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Saqib",
    role: "Lead Developer & Founder",
    description: "Full-stack developer passionate about AI-powered education tools",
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
      <section className="text-center py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About StudyMind AI</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Built with passion by a talented team at TEVTA's Computer Information Technology program, dedicated to transforming how students study and learn.
          </p>
        </motion.div>
      </section>

      <section className="py-12">
        <h2 className="text-2xl font-display font-bold text-center mb-8">Meet the Team</h2>
        <div className="grid md:grid-cols-1 gap-6 max-w-2xl mx-auto">
          {teamMembers.map((member, i) => {
            const IconComponent = member.icon;
            return (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <Card className="hover:elevated-shadow transition-all">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="h-7 w-7 text-primary-foreground" />
                      </div>
                      <div className="text-left">
                        <CardTitle className="text-xl">{member.name}</CardTitle>
                        <p className="text-sm text-primary font-semibold">{member.role}</p>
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
        <h2 className="text-2xl font-display font-bold text-center mb-8">Organization & Program</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {teamStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="text-center p-6 rounded-xl border bg-card hover:elevated-shadow transition-all"
            >
              <h3 className="text-sm font-semibold text-primary mb-2">{stat.label}</h3>
              <p className="text-2xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-8 rounded-2xl border gradient-bg/5 backdrop-blur-sm"
          >
            <div className="flex gap-4 mb-4">
              <Heart className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-display font-bold mb-2">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To revolutionize student learning by providing AI-powered study tools that are intuitive, accessible, and effective. We believe every student deserves personalized learning experiences that adapt to their unique needs and pace.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 rounded-xl border bg-card"
          >
            <Award className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-display font-bold mb-2">Innovation-Driven</h3>
            <p className="text-sm text-muted-foreground">
              Leveraging cutting-edge AI technology to create the next generation of educational tools.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 }}
            className="p-6 rounded-xl border bg-card"
          >
            <Users className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-display font-bold mb-2">Community Focused</h3>
            <p className="text-sm text-muted-foreground">
              Built by students, for students. We're committed to creating tools that truly help learners succeed.
            </p>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
