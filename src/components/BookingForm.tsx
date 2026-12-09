"use client";

import { useActionState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { submitBooking } from "@/app/actions/booking";
import { type BookingField, type BookingState, contactTimeOptions } from "@/lib/booking";
import { buttonClass } from "./ui";

const field =
  "mt-1.5 block w-full rounded-[var(--radius-field)] border border-charcoal/20 bg-white px-4 py-3 text-base placeholder:text-charcoal/50 focus:border-ink-blue focus:outline-none focus:ring-2 focus:ring-ink-blue/30 aria-[invalid=true]:border-red-700";

const fieldOrder: BookingField[] = ["parentName", "phone", "childAge", "program", "consent"];

export function BookingForm() {
  const t = useTranslations();
  const locale = useLocale();
  const [state, action, pending] = useActionState<BookingState, FormData>(submitBooking, { status: "idle" });
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Recorded on the client after mount so the time trap measures real fill time.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submit = (fd: FormData) => {
    fd.set("startedAt", String(startedAt.current));
    action(fd);
  };

  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const values = state.status === "error" ? state.values : undefined;
  // Remount inputs with the submitted values after an error (React resets the form).
  const formKey = state.status === "error" ? JSON.stringify(values ?? {}) : "fresh";

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error" && state.fieldErrors) {
      const first = fieldOrder.find((f) => state.fieldErrors?.[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--radius-media)] bg-white p-8 text-center shadow-lg outline-none md:p-12"
      >
        <CheckCircle2 aria-hidden className="mx-auto size-14 text-ink-blue" />
        <h3 className="mt-4 text-2xl font-extrabold">{t("visit.form.successTitle")}</h3>
        <p className="mt-2 text-lg">{t("visit.form.successBody")}</p>
      </div>
    );
  }

  const err = (f: BookingField) =>
    errors[f] ? (
      <p id={`${f}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
        {t(`visit.form.errors.${errors[f]}`)}
      </p>
    ) : null;
  const a11y = (f: BookingField) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `${f}-error` : undefined,
  });

  const banner =
    state.status === "error" && state.reason !== "validation" ? t(`visit.form.errors.${state.reason}`) : null;

  return (
    <form
      ref={formRef}
      key={formKey}
      action={submit}
      noValidate
      className="rounded-[var(--radius-media)] bg-white p-6 shadow-lg md:p-9"
    >
      <input type="hidden" name="locale" value={locale} />
      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden className="absolute -start-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {banner && (
        <p role="alert" className="mb-5 flex gap-2 rounded-[var(--radius-field)] bg-red-50 p-4 font-semibold text-red-800">
          <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
          {banner}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="font-semibold">{t("visit.form.parentName")}</span>
          <input name="parentName" autoComplete="name" maxLength={80} defaultValue={values?.parentName} className={field} {...a11y("parentName")} />
          {err("parentName")}
        </label>
        <label>
          <span className="font-semibold">{t("visit.form.phone")}</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            maxLength={25}
            placeholder="01XXXXXXXXX"
            defaultValue={values?.phone}
            className={`${field} text-start`}
            {...a11y("phone")}
          />
          {err("phone")}
        </label>
        <label className="flex items-center gap-3 self-end pb-3">
          <input name="isWhatsapp" type="checkbox" defaultChecked={values?.isWhatsapp} className="size-5 accent-charcoal" />
          <span>{t("visit.form.isWhatsapp")}</span>
        </label>
        <label>
          <span className="font-semibold">{t("visit.form.childAge")}</span>
          <input
            name="childAge"
            maxLength={40}
            placeholder={t("visit.form.childAgePlaceholder")}
            defaultValue={values?.childAge}
            className={field}
            {...a11y("childAge")}
          />
          {err("childAge")}
        </label>
        <label>
          <span className="font-semibold">{t("visit.form.program")}</span>
          <select name="program" defaultValue={values?.program ?? ""} className={field} {...a11y("program")}>
            <option value="" disabled>{t("visit.form.programPlaceholder")}</option>
            <option value="baby">{t("programs.items.baby.title")}</option>
            <option value="toddler">{t("programs.items.toddler.title")}</option>
            <option value="nursery">{t("programs.items.nursery.title")}</option>
            <option value="preschool">{t("programs.items.preschool.title")}</option>
            <option value="unsure">{t("visit.form.notSure")}</option>
          </select>
          {err("program")}
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="font-semibold">{t("visit.form.contactTime")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {contactTimeOptions.map((k) => (
              <label
                key={k}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-charcoal/20 px-4 py-2 has-[:checked]:border-charcoal has-[:checked]:bg-charcoal has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-ink-blue"
              >
                <input type="radio" name="contactTime" value={k} defaultChecked={values?.contactTime === k} className="sr-only" />
                {t(`visit.form.contactTimes.${k}`)}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="sm:col-span-2">
          <span className="font-semibold">{t("visit.form.message")}</span>
          <textarea name="message" rows={3} maxLength={1000} defaultValue={values?.message} className={field} />
        </label>
        <div className="sm:col-span-2">
          <label className="flex gap-3">
            <input
              name="consent"
              type="checkbox"
              // Keep the tick if it was given on the previous (rejected) attempt.
              defaultChecked={!!values && !errors.consent}
              className="mt-1 size-5 shrink-0 accent-charcoal"
              {...a11y("consent")}
            />
            <span className="text-sm">
              {t("visit.form.consent")}{" "}
              <Link href="/privacy" className="font-semibold text-ink-blue underline">
                {t("visit.form.privacy")}
              </Link>
            </span>
          </label>
          {err("consent")}
        </div>
      </div>

      <button type="submit" disabled={pending} className={buttonClass("primary", "mt-6 w-full")}>
        {pending && <Loader2 aria-hidden className="size-5 animate-spin" />}
        {pending ? t("visit.form.sending") : t("visit.form.submit")}
      </button>
    </form>
  );
}
