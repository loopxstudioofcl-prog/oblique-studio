"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Loader2, Mail, MessageCircle } from "lucide-react";
import { agency, projectTypes } from "@/data/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { MaskLine, Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

type FormState = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

const empty: FormState = { name: "", email: "", projectType: "", message: "" };

export function Contact() {
  const [form, setForm] = useState<FormState>(empty);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    function onProjectType(e: Event) {
      const type = (e as CustomEvent<{ type: string }>).detail?.type;
      if (type) setForm((f) => ({ ...f, projectType: type }));
    }
    window.addEventListener("oblique:project-type", onProjectType);
    return () => window.removeEventListener("oblique:project-type", onProjectType);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      setForm(empty);
    } catch {
      setError("Couldn't connect right now. Please email us directly at hello@oblique.studio.");
      setStatus("error");
    }
  }

  const whatsappHref = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(
    "Hi Oblique Studio — I have a project in mind and would love to talk."
  )}`;
  const mailtoHref = `mailto:${agency.email}?subject=${encodeURIComponent("New project enquiry")}`;

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 text-paper md:py-36 lg:py-44">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[140px]" aria-hidden="true" />

      <div className="container-wide relative">
        <SectionLabel index="07" dark>
          Start a Project
        </SectionLabel>

        <h2 className="display-tight mt-10 max-w-[1100px] text-[clamp(2.8rem,6.4vw,6.5rem)]">
          <MaskLine>Have a Project in Mind? </MaskLine>
          <MaskLine delay={0.1}>
            <span className="serif-italic text-accent">Let&apos;s Create</span> Something{" "}
          </MaskLine>
          <MaskLine delay={0.2}>Amazing.</MaskLine>
        </h2>

        <div className="mt-16 grid gap-16 border-t border-paper/15 pt-12 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          {/* Left column — details */}
          <div className="flex flex-col justify-between gap-12 lg:col-span-5">
            <Reveal>
              <p className="max-w-[400px] text-[1.02rem] leading-[1.75] text-paper/62">
                Tell us what you&apos;re building. We&apos;ll reply within one working day with
                honest thoughts, a clear next step and a sense of whether we&apos;re the right fit.
              </p>
            </Reveal>

            <div className="space-y-8">
              <Reveal delay={0.08}>
                <span className="label-mono text-paper/40">Direct lines</span>
                <a
                  href={mailtoHref}
                  className="mt-3 flex items-center gap-3 text-[1.2rem] text-paper transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-accent" strokeWidth={1.6} />
                  {agency.email}
                </a>
                <p className="mt-2 pl-7 text-[0.86rem] text-paper/45">{agency.location}</p>
              </Reveal>

              <Reveal delay={0.14}>
                <Magnetic
                  as="a"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  strength={0.2}
                  className="inline-flex items-center gap-3 rounded-full border border-paper/25 px-5 py-3 text-paper transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-ink"
                  dataCursor="link"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                  <span className="label-mono text-[11px]">Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Magnetic>
              </Reveal>

              <Reveal delay={0.2}>
                <span className="label-mono text-paper/40">Follow the studio</span>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {agency.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-[0.92rem] text-paper/75 transition-colors hover:text-accent"
                    >
                      {s.name}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right column — form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[460px] flex-col justify-center border border-paper/18 bg-paper/[0.03] p-8 md:p-14"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink">
                  <Check className="h-7 w-7" strokeWidth={1.8} />
                </span>
                <h3 className="display-tight mt-8 text-[clamp(2.2rem,4vw,3.5rem)]">
                  Message received.
                </h3>
                <p className="mt-4 max-w-md text-[1rem] leading-[1.7] text-paper/62">
                  Thanks for reaching out. We&apos;ve got your brief and will be in touch within one
                  working day. In the meantime, feel free to explore more of our work.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="label-mono mt-10 w-fit border-b border-accent pb-1 text-accent"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                <div className="grid gap-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="label-mono text-paper/45">Your Name *</span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="mt-3 w-full border-b border-paper/25 bg-transparent pb-3 text-[1.05rem] text-paper placeholder:text-paper/25 focus:border-accent focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="label-mono text-paper/45">Email Address *</span>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="mt-3 w-full border-b border-paper/25 bg-transparent pb-3 text-[1.05rem] text-paper placeholder:text-paper/25 focus:border-accent focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="label-mono text-paper/45">Project Type *</span>
                  <div className="relative mt-3">
                    <select
                      required
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full appearance-none border-b border-paper/25 bg-transparent pb-3 pr-8 text-[1.05rem] text-paper focus:border-accent focus:outline-none"
                    >
                      <option value="" disabled className="bg-ink text-paper">
                        Select a discipline
                      </option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type} className="bg-ink text-paper">
                          {type}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-1 bottom-3 text-paper/50">
                      ↓
                    </span>
                  </div>
                </label>

                <label className="block">
                  <span className="label-mono text-paper/45">Tell Us About Your Project *</span>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="A little about your brand, your goals and your timeline..."
                    className="mt-3 w-full resize-none border-b border-paper/25 bg-transparent pb-3 text-[1.05rem] leading-relaxed text-paper placeholder:text-paper/25 focus:border-accent focus:outline-none"
                  />
                </label>

                {status === "error" && (
                  <p role="alert" className="text-[0.9rem] text-accent">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-5 pt-2">
                  <Magnetic
                    as="button"
                    type="submit"
                    disabled={status === "loading"}
                    strength={0.2}
                    className="group inline-flex items-center gap-5 rounded-full bg-accent py-3 pl-6 pr-3 text-ink transition-colors duration-300 hover:bg-paper disabled:opacity-60"
                    dataCursor="link"
                  >
                    <span className="label-mono text-[11px] font-medium">
                      {status === "loading" ? "Sending..." : "Send Enquiry"}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                      {status === "loading" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                    </span>
                  </Magnetic>
                  <span className="label-mono text-[10px] text-paper/35">
                    No spam. Just a thoughtful reply.
                  </span>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
