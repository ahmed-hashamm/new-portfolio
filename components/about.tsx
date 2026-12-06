"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className=" max-w-[45rem] text-center leading-8  scroll-mt-28 mb-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        I hold a <span className="font-medium">B.S. in Computer Science</span> from HITEC University, Taxila (2026, CGPA 3.65/4.0) and have{" "}
        <span className="font-medium">2 years of self-directed experience</span> shipping production applications with integrated AI and large language model (LLM) pipelines.
      </p>

      <p className="mb-3">
        Across my work—from <span className="font-medium">AI Productivity Tracker</span> and <span className="font-medium">VibeDiligence</span> to{" "}
        <span className="font-medium">Class Pilot</span> and <span className="font-medium">SOC Shield</span>—I build end-to-end systems spanning React and Next.js interfaces, Python and FastAPI REST APIs, PostgreSQL/Supabase databases, RAG vector search, and data analytics with pandas and scikit-learn.
      </p>

      <p>
        I have also gained hands-on experience as a{" "}
        <span className="font-medium">Cyber Security (Application Security) Intern</span> at DevelopersHub Corporation,{" "}
        <span className="font-medium">Freelance Full Stack Developer</span> for SOC Shield, and{" "}
        <span className="font-medium">Frontend Developer Intern</span> at Kode Studio, alongside certifications from Anthropic, The Linux Foundation (OpenSSF), HackerRank, and Cisco.
      </p>

    </motion.section>
  );
}
