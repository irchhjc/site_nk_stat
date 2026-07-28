import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Veuillez indiquer votre nom complet."),
  company: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Adresse email invalide."),
  subject: z.string().min(2, "Veuillez indiquer un sujet."),
  message: z.string().min(10, "Votre message doit contenir au moins 10 caractères."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
