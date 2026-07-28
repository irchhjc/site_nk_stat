import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";
import { siteConfig } from "@/data/site-config";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Données invalides.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { name, company, phone, email, subject, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY manquante dans les variables d'environnement.");
    return NextResponse.json(
      { error: "Le service d'envoi n'est pas configuré." },
      { status: 500 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "NK STAT CONSULTING <onboarding@resend.dev>",
      to: siteConfig.contact.email,
      replyTo: email,
      subject: `[Site web] ${subject}`,
      text: [
        `Nom: ${name}`,
        company ? `Entreprise: ${company}` : null,
        phone ? `Téléphone: ${phone}` : null,
        `Email: ${email}`,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur d'envoi Resend:", error);
    return NextResponse.json(
      { error: "L'envoi du message a échoué. Veuillez réessayer." },
      { status: 500 }
    );
  }
}
