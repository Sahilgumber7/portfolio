"use server";
import { Resend } from "resend";
import { portfolioConfig } from "@/config/portfolio.config";

export async function SendEmail(formdata: FormData): Promise<{ success: boolean; message: string }> {
  const name = formdata.get("name");
  const email = formdata.get("SenderEmail");
  const message = formdata.get("message");
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string" ||
    !name.trim() || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
    message.trim().length < 10 || message.length > 5000) {
    return { success: false, message: "Please enter your name, a valid email, and a message between 10 and 5,000 characters." };
  }
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) {
    return { success: false, message: "The contact form is temporarily unavailable. Please use the email link below." };
  }
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: portfolioConfig.email,
      reply_to: email,
      subject: `Portfolio message from ${name.trim()}`,
      text: `Name: ${name.trim()}\nEmail: ${email}\n\n${message.trim()}`,
    });
    if (!result?.id) return { success: false, message: "Your message could not be sent. Please use the email link below." };
    return { success: true, message: "Thanks! Your message has been sent." };
  } catch {
    return { success: false, message: "Your message could not be sent. Please try again or use the email link below." };
  }
}
