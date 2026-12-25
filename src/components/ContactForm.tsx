import { useEffect, useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { EMAIL } from "@/data/contact";

/** Message form; sends through EmailJS. A successful send swaps the form for a confirmation. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null);
  // EmailJS's own reason for a failed send (e.g. "412 Gmail_API: Invalid grant"), shown on the dev server only
  const [errorDetail, setErrorDetail] = useState("");
  const confirmation = useRef<HTMLHeadingElement>(null);

  // Screen readers and keyboard users land on the confirmation, not on a vanished form
  useEffect(() => {
    if (sent) confirmation.current?.focus();
  }, [sent]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setStatus("sending");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_9c5mufs";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_7si8nb1";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "WaWWR9SKl2a8lUbdO";

    try {
      await emailjs.send(serviceId, templateId, { name, from_name: name, email, reply_to: email, message }, publicKey);
      setSent({ name, email });
      setName("");
      setEmail("");
      setMessage("");
      setStatus("idle");
    } catch (error) {
      console.error("EmailJS dispatch failure:", error);
      const e = error as { status?: number; text?: string; message?: string };
      setErrorDetail([e?.status, e?.text ?? e?.message].filter(Boolean).join(" ") || String(error));
      setStatus("error");
    }
  };

  if (sent) {
    return (
      <div>
        <h2 ref={confirmation} tabIndex={-1} className="text-heading outline-none">Thanks, {sent.name.trim().split(/\s+/)[0]}. Message received.</h2>
        <p className="mt-5 max-w-lg text-lead text-muted">It has reached the team's inbox. We will reply to {sent.email} as soon as we can.</p>
        <button type="button" onClick={() => setSent(null)} className="button button-quiet mt-8">Send another message</button>
      </div>
    );
  }

  const sending = status === "sending";
  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-heading">Send a message</h2>
      <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-muted">Name</label>
          <input id="contact-name" type="text" required autoComplete="name" disabled={sending} value={name} onChange={(e) => setName(e.target.value)} className="field" />
        </div>
        <div>
          <label htmlFor="contact-email" className="text-muted">Email</label>
          <input id="contact-email" type="email" required autoComplete="email" disabled={sending} value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="text-muted">Message</label>
          <textarea id="contact-message" rows={5} required disabled={sending} value={message} onChange={(e) => setMessage(e.target.value)} className="field resize-y" />
        </div>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-6 text-danger">
          Your message was not sent. Please try again, or write to <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">{EMAIL}</a>.
          {import.meta.env.DEV && errorDetail && <span className="data mt-1 block">EmailJS: {errorDetail}</span>}
        </p>
      )}
      <button type="submit" disabled={sending} className="button mt-9 max-sm:w-full">{sending ? "Sending…" : "Send message"}</button>
    </form>
  );
}
