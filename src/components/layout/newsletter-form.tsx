"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function NewsletterForm() {
  return (
    <form
      className="mt-5 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        toast.success("Merci pour votre inscription à notre newsletter !");
        e.currentTarget.reset();
      }}
    >
      <Input type="email" required placeholder="Votre email" className="bg-background" />
      <Button type="submit" className="bg-navy hover:bg-navy-light text-white shrink-0">
        S&apos;abonner
      </Button>
    </form>
  );
}
