"use client";
import React from "react";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";

export default function Contact() {
  const { ref } = useSectionInView("Contact");
  return (
    <section ref={ref} id="contact" className="scroll-mt-28 mb-28">
      <SectionHeading>Contact Me!</SectionHeading>
      <div className="flex flex-col justify-center items-center">
        <p className="text-center">
          Contact me directly at{" "}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=ahmedhasham90012@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 font-medium"
          >
            ahmedhasham90012@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
