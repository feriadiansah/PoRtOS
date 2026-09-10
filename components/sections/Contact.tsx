"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data";
import { fadeUp, staggerContainer } from "@/lib/utils";

export default function Contact() {
  const contactLinks = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Github, label: "GitHub", value: "GitHub Profile", href: profile.github },
    { icon: Linkedin, label: "LinkedIn", value: profile.name, href: profile.linkedin },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          eyebrow="Let's connect"
          title="Contact Me"
          description="Punya project, pertanyaan, atau ingin berkolaborasi? Jangan ragu untuk menghubungi saya."
        />

        {/* MULAI BLOK KODE YANG BARU (Di tengah tanpa Form) */}
        <div className="mx-auto flex max-w-xl flex-col gap-4">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer(0.12)}
            className="flex flex-col gap-4"
          >
            {contactLinks.map(({ icon: Icon, label, value, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                variants={fadeUp}
                whileHover={{ y: -4, x: 2 }}
                className="glass-card flex items-center gap-4 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon size={18} />
                </span>
                <span>
                  <span className="block text-xs text-text-secondary">{label}</span>
                  <span className="block text-sm font-medium text-white">{value}</span>
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
        {/* AKHIR BLOK KODE YANG BARU */}

      </div>
    </section>
  );
}