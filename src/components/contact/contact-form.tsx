"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactFormValues } from "@/lib/validations/contact";

export function ContactForm() {
  const searchParams = useSearchParams();
  const prefillService = searchParams.get("service");
  const prefillFormation = searchParams.get("formation");

  const defaultSubject = prefillFormation
    ? `Inscription à la formation : ${prefillFormation.replace(/-/g, " ")}`
    : prefillService
      ? `Demande concernant le service : ${prefillService.replace(/-/g, " ")}`
      : "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      subject: defaultSubject,
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Request failed");

      toast.success("Votre message a bien été envoyé. Nous vous répondrons rapidement.");
      reset();
    } catch {
      toast.error("Une erreur est survenue. Veuillez réessayer ou nous écrire directement par email.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Nom complet *</Label>
          <Input id="name" className="mt-1.5 bg-background" {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="company">Entreprise</Label>
          <Input id="company" className="mt-1.5 bg-background" {...register("company")} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Téléphone</Label>
          <Input id="phone" type="tel" className="mt-1.5 bg-background" {...register("phone")} />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" className="mt-1.5 bg-background" {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="subject">Sujet *</Label>
        <Input id="subject" className="mt-1.5 bg-background" {...register("subject")} />
        {errors.subject && <p className="mt-1 text-xs text-destructive">{errors.subject.message}</p>}
      </div>

      <div>
        <Label htmlFor="message">Message *</Label>
        <Textarea id="message" rows={5} className="mt-1.5 bg-background" {...register("message")} />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        size="lg"
        className="w-full bg-navy hover:bg-navy-light text-white sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Envoi en cours...
          </>
        ) : (
          <>
            Envoyer <Send className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}
