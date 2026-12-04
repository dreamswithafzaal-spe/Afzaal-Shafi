import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { INQUIRY_TYPES } from "@/content/site";

const schema = z.object({
  name: z.string().trim().min(1, "Please share your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(255),
  inquiry_type: z.string().min(1, "Choose an inquiry type").max(60),
  message: z.string().trim().min(10, "A few more words, please (10+ characters)").max(4000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const field =
  "w-full border-0 border-b border-input bg-transparent px-0 py-3 text-ivory placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-0";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    // Spam protection: hidden honeypot field + minimum time on page.
    if (fd.get("website") || Date.now() - startedAt < 2500) {
      setStatus("sent");
      return;
    }
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("contact_messages").insert(parsed.data);
    if (error) {
      setStatus("error");
      toast.error("Your message couldn't be sent. Please try again in a moment.");
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-gold/30 p-10 text-center">
        <p className="eyebrow text-gold">Message received</p>
        <p className="mt-4 font-display text-3xl font-light text-ivory">Thank you for reaching out.</p>
        <p className="mt-3 text-muted-foreground">Every great connection begins with a conversation. I'll be in touch.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-7">
      <div className="hidden" aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-muted-foreground">Name</span>
          <input name="name" className={field} autoComplete="name" aria-invalid={!!errors.name} />
          {errors.name && <span className="mt-1 block text-sm text-destructive">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="eyebrow text-muted-foreground">Email</span>
          <input name="email" type="email" className={field} autoComplete="email" aria-invalid={!!errors.email} />
          {errors.email && <span className="mt-1 block text-sm text-destructive">{errors.email}</span>}
        </label>
      </div>
      <label className="block">
        <span className="eyebrow text-muted-foreground">Inquiry type</span>
        <select name="inquiry_type" defaultValue="" className={`${field} bg-cosmic`} aria-invalid={!!errors.inquiry_type}>
          <option value="" disabled>
            Select one
          </option>
          {INQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {errors.inquiry_type && <span className="mt-1 block text-sm text-destructive">{errors.inquiry_type}</span>}
      </label>
      <label className="block">
        <span className="eyebrow text-muted-foreground">Message</span>
        <textarea name="message" rows={5} className={`${field} resize-none`} aria-invalid={!!errors.message} />
        {errors.message && <span className="mt-1 block text-sm text-destructive">{errors.message}</span>}
      </label>
      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-gold px-8 py-4 text-xs font-semibold tracking-[0.28em] text-primary-foreground transition-colors hover:bg-ivory disabled:opacity-60"
        >
          {status === "sending" ? "SENDING…" : "SEND MESSAGE"}
        </button>
        {status === "error" && <p className="text-sm text-destructive">Something went wrong. Please try again.</p>}
      </div>
    </form>
  );
}
