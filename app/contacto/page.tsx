import type { Metadata } from "next";
import { ContactDetails } from "@/components/ContactDetails";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Pide a Don Pionono por WhatsApp al ${site.phoneDisplay} o escribe desde el formulario. Instagram ${site.instagramHandle}.`,
};

export default function ContactPage() {
  return (
    <div className="container">
      <PageHeader
        eyebrow="Hablemos"
        title="Contacto"
        lead="Cuéntanos qué necesitas. Respondemos por WhatsApp, sin formularios perdidos."
      />
      <div className={styles.layout}>
        <ContactForm />
        <ContactDetails />
      </div>
    </div>
  );
}
