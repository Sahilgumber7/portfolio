"use client";
import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "./ui/button";
import { SendEmail } from "./SendEmail";
import { portfolioConfig } from "@/config/portfolio.config";

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    setPending(true);
    setResult(null);
    try {
      const response = await SendEmail(new FormData(form));
      setResult(response);
      if (response.success) form.reset();
    } catch {
      setResult({ success: false, message: "Unable to connect. Please try again or email me directly below." });
    } finally { setPending(false); }
  }
  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="space-y-6" aria-busy={pending}>
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" autoComplete="name" required maxLength={100} placeholder="Your name" className="h-12 rounded-xl bg-background text-base" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <Input id="email" name="SenderEmail" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className="h-12 rounded-xl bg-background text-base" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Your message</Label>
          <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Tell me about your project or opportunity."
            className="w-full resize-y rounded-xl border border-input bg-background p-4 text-base" />
        </div>
        <Button type="submit" disabled={pending} className="w-full h-12 rounded-xl text-base">{pending ? "Sending..." : "Send message"}</Button>
        <div role="status" aria-live="polite" aria-atomic="true">{result && <p className="rounded-xl border border-border bg-secondary p-4 text-sm">{result.message}</p>}</div>
      </form>
      <p className="text-base text-muted-foreground">Prefer email? <a className="underline underline-offset-4 break-all" href={`mailto:${portfolioConfig.email}`}>{portfolioConfig.email}</a></p>
    </div>
  );
}
