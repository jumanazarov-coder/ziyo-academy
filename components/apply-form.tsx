"use client";

import { FormEvent, useEffect, useState } from "react";
import { courses, type CourseId } from "@/lib/content";

const PHONE_PREFIX = "+998 ";

export function ApplyForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(PHONE_PREFIX);
  const [course, setCourse] = useState<CourseId | "">("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; course?: string }>({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onPick = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (courses.some((item) => item.id === id)) {
        setCourse(id as CourseId);
        setDone(false);
        setErrors({});
      }
    };
    window.addEventListener("ziyo-course", onPick);
    return () => window.removeEventListener("ziyo-course", onPick);
  }, []);

  function onPhoneChange(value: string) {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("998")) digits = digits.slice(3);
    digits = digits.slice(0, 9);
    const parts = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)].filter(Boolean);
    setPhone(parts.length ? `+998 ${parts.join(" ")}` : PHONE_PREFIX);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) nextErrors.name = "Ismingizni kiriting.";
    const localDigits = phone.replace(/\D/g, "").replace(/^998/, "");
    if (localDigits.length !== 9) {
      nextErrors.phone = "Telefon raqamini to'liq kiriting: +998 va 9 ta raqam.";
    }
    if (!course) nextErrors.course = "Kursni tanlang.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setDone(true);
  }

  return (
    <section id="ariza" className="scroll-mt-20 bg-navy py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="text-white">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Ariza</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Bepul sinov darsiga yoziling</h2>
          <p className="mt-4 max-w-md text-base leading-7 text-white/75">
            Ism va telefonni qoldiring. Maslahatchi bir ish kuni ichida qo'ng'iroq qiladi, darajangizni
            aniqlaydi va mos guruhni taklif qiladi.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/80">
            <li>Sinov darsi uchun to'lov yo'q</li>
            <li>Guruh ertalab yoki kechqurun bo'lishi mumkin</li>
            <li>Xohlasangiz, keyinroq boshqa kursga o'tishingiz mumkin</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-2xl sm:p-8">
          {done ? (
            <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-8 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-600 text-white">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                  <path d="M5 11.5l3.6 3.6L17 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p className="mt-4 text-lg font-extrabold text-emerald-800">
                Arizangiz qabul qilindi! Tez orada bog'lanamiz.
              </p>
              <p className="mt-2 text-sm leading-6 text-emerald-700">
                {name.trim()}, tanlovingiz qayd etildi. Telefoningiz yonida bo'lsin.
              </p>
              <button
                type="button"
                className="mt-6 text-sm font-bold text-emerald-800 underline underline-offset-4"
                onClick={() => {
                  setDone(false);
                  setName("");
                  setPhone(PHONE_PREFIX);
                  setCourse("");
                }}
              >
                Yana bir ariza qoldirish
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="ism" className="mb-1.5 block text-sm font-bold text-navy">
                  Ism
                </label>
                <input
                  id="ism"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Masalan, Madina"
                  aria-invalid={Boolean(errors.name)}
                  className="h-12 w-full rounded-xl border border-line px-4 text-base outline-none transition focus:border-navy focus:ring-4 focus:ring-navy/10"
                />
                {errors.name ? <p className="mt-1.5 text-sm text-red-600">{errors.name}</p> : null}
              </div>

              <div>
                <label htmlFor="telefon" className="mb-1.5 block text-sm font-bold text-navy">
                  Telefon raqami
                </label>
                <input
                  id="telefon"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => onPhoneChange(event.target.value)}
                  placeholder="+998 90 123 45 67"
                  aria-invalid={Boolean(errors.phone)}
                  className="h-12 w-full rounded-xl border border-line px-4 text-base outline-none transition focus:border-navy focus:ring-4 focus:ring-navy/10"
                />
                {errors.phone ? <p className="mt-1.5 text-sm text-red-600">{errors.phone}</p> : null}
              </div>

              <div>
                <label htmlFor="kurs" className="mb-1.5 block text-sm font-bold text-navy">
                  Kursni tanlash
                </label>
                <div className="relative">
                  <select
                    id="kurs"
                    name="course"
                    value={course}
                    onChange={(event) => setCourse(event.target.value as CourseId | "")}
                    aria-invalid={Boolean(errors.course)}
                    className="h-12 w-full appearance-none rounded-xl border border-line bg-white px-4 pr-10 text-base outline-none transition focus:border-navy focus:ring-4 focus:ring-navy/10"
                  >
                    <option value="">Kursni tanlang</option>
                    {courses.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M3 5.2L7 9l4-3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                </div>
                {errors.course ? <p className="mt-1.5 text-sm text-red-600">{errors.course}</p> : null}
              </div>

              <button
                type="submit"
                className="h-12 w-full rounded-full bg-amber text-base font-bold text-navy-deep transition hover:bg-amber-deep"
              >
                Ariza yuborish
              </button>
              <p className="text-center text-xs leading-5 text-muted">
                Raqamingiz faqat dars vaqtini kelishish uchun ishlatiladi.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
