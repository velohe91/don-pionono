"use client";

import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { contactMessage, whatsappHref } from "@/lib/order";
import styles from "./ContactForm.module.css";

type Values = {
  name: string;
  phone: string;
  message: string;
};

type Errors = Partial<Values>;

const empty: Values = { name: "", phone: "", message: "" };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Cuéntanos cómo te llamas.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) {
    errors.phone = "Revisa el teléfono. Con 8 números alcanza.";
  }
  if (values.message.trim().length < 5) {
    errors.message = "Falta el mensaje. ¿Qué te gustaría pedir?";
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof Values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSent(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSent(false);
      return;
    }

    const href = whatsappHref(contactMessage(values));
    const opened = window.open(href, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = href;
    setSent(true);
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <h2>Escríbenos</h2>
      <p className={styles.intro}>
        El mensaje se abre en WhatsApp para que nos llegue directo.
      </p>

      <label className={styles.field}>
        <span>Nombre</span>
        <input
          name="nombre"
          autoComplete="name"
          value={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "error-nombre" : undefined}
          onChange={(event) => update("name", event.target.value)}
        />
        {errors.name ? (
          <span id="error-nombre" className={styles.error} role="alert">
            {errors.name}
          </span>
        ) : null}
      </label>

      <label className={styles.field}>
        <span>Teléfono</span>
        <input
          name="telefono"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "error-telefono" : undefined}
          onChange={(event) => update("phone", event.target.value)}
        />
        {errors.phone ? (
          <span id="error-telefono" className={styles.error} role="alert">
            {errors.phone}
          </span>
        ) : null}
      </label>

      <label className={styles.field}>
        <span>Mensaje</span>
        <textarea
          name="mensaje"
          rows={5}
          value={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "error-mensaje" : undefined}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message ? (
          <span id="error-mensaje" className={styles.error} role="alert">
            {errors.message}
          </span>
        ) : null}
      </label>

      <button type="submit" className={`dp-btn dp-btn-teal ${styles.submit}`}>
        <WhatsAppIcon />
        Enviar por WhatsApp
      </button>

      {sent ? (
        <p className={styles.status} role="status">
          Abrimos WhatsApp con tu mensaje. Si no apareció, revisa que el navegador permita ventanas nuevas.
        </p>
      ) : null}
    </form>
  );
}
