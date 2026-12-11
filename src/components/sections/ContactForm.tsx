"use client";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { contact, site } from "@/content/site";
import { getSupabase } from "@/lib/supabase";
import Button from "@/components/ui/Button";

const schema = z.object({
  full_name: z.string().trim().min(2, "Please tell us your name."),
  email: z.string().trim().min(1, "We need an email to reply to.").email("That email doesn't look quite right."),
  phone: z.string().trim().max(30, "That phone number is too long.").optional(),
  project_type: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().trim().min(10, "Please share a few more details (at least 10 characters)."),
  company_website: z.string().optional(), // honeypot
});
type FormValues = z.infer<typeof schema>;
type Status = "idle" | "loading" | "success" | "error";

const field =
  "peer w-full border-0 border-b-2 border-walnut/30 bg-transparent px-0 pb-2 pt-2 text-lg text-charcoal placeholder:text-walnut/50 transition-colors focus:border-honey-dark focus:outline-none focus:ring-0 aria-[invalid=true]:border-red-700";

function Err({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0, y: -6 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden pt-2 font-mono text-xs text-red-800"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="label-mono block text-blueprint">
      {children}
      {required ? (
        <span aria-hidden="true" className="text-red-800">
          {" "}
          *
        </span>
      ) : (
        <span className="text-walnut/70"> (optional)</span>
      )}
    </label>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const successRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: "onTouched" });

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const onSubmit = async (v: FormValues) => {
    // Honeypot: bots fill hidden fields. Pretend it worked, store nothing.
    if (v.company_website) {
      setStatus("success");
      return;
    }
    const supabase = getSupabase();
    if (!supabase) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const { error } = await supabase.from("contact_submissions").insert({
        full_name: v.full_name,
        email: v.email,
        phone: v.phone || null,
        project_type: v.project_type || null,
        budget: v.budget || null,
        message: v.message,
      });
      if (error) throw error;
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative border border-walnut/25 bg-cream-200/70 p-6 shadow-[8px_8px_0_0_rgba(59,42,30,0.12)] sm:p-10">
      <span aria-hidden="true" className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-honey-dark" />
      <span aria-hidden="true" className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-honey-dark" />

      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="ok"
            ref={successRef}
            tabIndex={-1}
            role="status"
            className="flex min-h-[26rem] flex-col items-center justify-center text-center outline-none"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <svg viewBox="0 0 120 120" className="h-28 w-28 text-honey-dark" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <motion.circle data-draw cx="60" cy="60" r="48" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: "easeInOut" }} />
              <motion.path data-draw d="M36 62l16 16 32-38" stroke="#3B2A1E" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }} />
            </svg>
            <motion.p
              className="mt-8 max-w-sm font-serif text-3xl font-light leading-snug text-walnut"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              {contact.success}
            </motion.p>
            <motion.button
              type="button"
              onClick={() => setStatus("idle")}
              className="label-mono mt-8 border-b border-walnut text-walnut hover:text-honey-dark"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              Send another message
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-x-8 gap-y-8 sm:grid-cols-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Contact form"
          >
            {/* Honeypot, hidden from people and assistive tech */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="company_website">Leave this empty</label>
              <input id="company_website" type="text" tabIndex={-1} autoComplete="off" {...register("company_website")} />
            </div>

            <div>
              <Label htmlFor="full_name" required>Full name</Label>
              <input id="full_name" autoComplete="name" placeholder="Jane Smith" className={field} aria-invalid={!!errors.full_name} aria-describedby="full_name-err" {...register("full_name")} />
              <Err id="full_name-err" msg={errors.full_name?.message} />
            </div>
            <div>
              <Label htmlFor="email" required>Email</Label>
              <input id="email" type="email" autoComplete="email" placeholder="jane@email.com" className={field} aria-invalid={!!errors.email} aria-describedby="email-err" {...register("email")} />
              <Err id="email-err" msg={errors.email?.message} />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <input id="phone" type="tel" autoComplete="tel" placeholder="(512) 555-0123" className={field} aria-invalid={!!errors.phone} aria-describedby="phone-err" {...register("phone")} />
              <Err id="phone-err" msg={errors.phone?.message} />
            </div>
            <div>
              <Label htmlFor="project_type">Project type</Label>
              <select id="project_type" className={`${field} cursor-pointer`} defaultValue="" {...register("project_type")}>
                <option value="">Select a project type</option>
                {contact.projectTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="budget">Budget range</Label>
              <select id="budget" className={`${field} cursor-pointer`} defaultValue="" {...register("budget")}>
                <option value="">Select a range</option>
                {contact.budgets.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="message" required>Tell us about your project</Label>
              <textarea id="message" rows={5} placeholder="Dimensions, materials, timeline, inspiration…" className={`${field} resize-y`} aria-invalid={!!errors.message} aria-describedby="message-err" {...register("message")} />
              <Err id="message-err" msg={errors.message?.message} />
            </div>

            <div className="sm:col-span-2">
              <AnimatePresence>
                {status === "error" && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 overflow-hidden border-l-4 border-red-700 bg-red-50 text-sm text-red-900"
                  >
                    <p className="p-4">
                      Sorry, that didn&rsquo;t go through. Please try again, or reach us directly at{" "}
                      <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a> or{" "}
                      <a className="font-semibold underline" href={`tel:${site.phoneHref}`}>{site.phone}</a>.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="flex flex-wrap items-center gap-5">
                <Button type="submit" disabled={status === "loading"} arrow={status !== "loading"}>
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    "Send message"
                  )}
                </Button>
                <p className="label-mono !text-[0.62rem] text-walnut/80">We reply within 1–2 business days.</p>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
