"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Target, Heart, Lightbulb, Shield, Users, Sparkles } from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We push boundaries with cutting-edge research and novel engineering approaches.",
  },
  {
    icon: Target,
    title: "Precision Engineering",
    description: "Every solution is crafted with rigorous scientific methodology and attention to detail.",
  },
  {
    icon: Heart,
    title: "Sustainability",
    description: "Clean-tech at heart — our work directly contributes to a greener, healthier planet.",
  },
  {
    icon: Shield,
    title: "Reliability",
    description: "Industrial-grade quality. We build systems that perform 24/7 in the harshest environments.",
  },
];

const teamMembers = [
  { name: "Team Member 1", role: "Engineering Lead", initials: "TM" },
  { name: "Team Member 2", role: "AI Research", initials: "TM" },
  { name: "Team Member 3", role: "IoT Systems", initials: "TM" },
  { name: "Team Member 4", role: "Chemical Engineering", initials: "TM" },
  { name: "Team Member 5", role: "Product Design", initials: "TM" },
  { name: "Team Member 6", role: "Data Science", initials: "TM" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="pt-20 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(110,36,255,0.08)_0%,transparent_60%)] pointer-events-none" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-4"
          >
            About <span className="text-gradient">Elicius Energy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 text-lg max-w-2xl mx-auto"
          >
            Deep-tech innovation from IIT Madras Research Park, transforming
            industries through IoT, AI, and electrochemical systems.
          </motion.p>
        </div>
      </section>

      {/* ─── Leadership & Vision ─── */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-5/12 flex justify-center"
            >
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-[var(--color-primary)]/10">
                <Image
                  src="/raghu_sir.png"
                  alt="Founder — Elicius Energy"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full lg:w-7/12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-[var(--color-primary)]/30">
                <Sparkles className="w-4 h-4 text-[var(--color-primary)]" />
                <span className="text-sm font-medium text-[var(--color-primary)] uppercase tracking-wider">
                  Leadership &amp; Vision
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {/* EDIT: Founder name here */}
                Dr. Raghunathan Rengaswamy
              </h2>
              <p className="text-[var(--color-primary)] font-medium mb-6">
                Founder &amp; Visionary
              </p>

              {/*
                ─── EDITABLE BIO PASSAGE ───
                Edit the passage below to update the leadership bio.
                File: src/app/about/page.tsx, search for "EDITABLE BIO"
              */}
              <div className="space-y-4 text-neutral-300 leading-relaxed text-lg">
                <p>
                  A distinguished professor at IIT Madras, Dr. Raghunathan Rengaswamy
                  brings decades of experience in chemical engineering, process systems,
                  and AI-driven innovation. His vision for Elicius Energy is rooted in
                  bridging the gap between cutting-edge research and real-world industrial
                  deployment.
                </p>
                <p>
                  Under his leadership, Elicius Energy has grown from a research initiative
                  into a full-spectrum deep-tech company delivering custom IoT products,
                  AI solutions, and electrochemical innovations to clients across industries.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Our Mission ─── */}
      <section className="py-24 border-t border-white/5 bg-white/[0.01]">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Our <span className="text-gradient">Mission</span>
            </h2>
            <p className="text-xl md:text-2xl text-neutral-300 leading-relaxed font-light">
              To accelerate the adoption of intelligent industrial systems by
              fusing deep scientific understanding with modern AI and IoT
              technologies — creating solutions that are not only innovative but
              sustainable, reliable, and impactful at scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Our Values ─── */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Our <span className="text-gradient">Values</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card rounded-2xl p-8 text-center group hover:border-[var(--color-primary)]/30 transition-colors"
                >
                  <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-[var(--color-primary)]/20 group-hover:border-[var(--color-primary)]/30 transition-all">
                    <Icon className="w-7 h-7 text-neutral-400 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{val.title}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{val.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Our Team ─── */}
      <section className="py-24 border-t border-white/5 bg-white/[0.01]">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            Our <span className="text-gradient">Team</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-neutral-400 text-center mb-16 max-w-2xl mx-auto"
          >
            A multidisciplinary team of engineers, researchers, and innovators
            working at the frontier of deep tech.
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="glass-card rounded-2xl p-6 text-center group hover:border-[var(--color-primary)]/30 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--color-primary)]/30 to-[var(--color-accent)]/30 border border-white/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-neutral-400" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{member.name}</h3>
                <p className="text-xs text-neutral-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
