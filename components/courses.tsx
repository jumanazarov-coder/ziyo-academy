"use client";

import { courses } from "@/lib/content";

export function Courses() {
  function choose(id: string) {
    window.dispatchEvent(new CustomEvent("ziyo-course", { detail: id }));
    document.getElementById("ariza")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="kurslar" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-deep">Kurslar</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Sizga mos yo'nalishni tanlang
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Uchta aniq dastur. Har birida muddat, oylik narx va qo'lga tushadigan natija ochiq yozilgan.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {courses.map((course) => (
            <article
              key={course.id}
              className={`flex flex-col rounded-3xl p-6 sm:p-7 ${
                course.featured
                  ? "bg-navy text-white shadow-[0_24px_50px_-28px_rgba(7,24,51,0.8)]"
                  : "border border-line bg-white shadow-[0_16px_40px_-28px_rgba(7,24,51,0.45)]"
              }`}
            >
              {course.featured ? (
                <span className="mb-4 w-fit rounded-full bg-amber px-3 py-1 text-xs font-bold text-navy-deep">
                  Eng tanlangan
                </span>
              ) : (
                <span className="mb-4 w-fit rounded-full bg-mist px-3 py-1 text-xs font-bold text-navy">
                  Amaliy kurs
                </span>
              )}

              <h3 className="text-2xl font-extrabold tracking-tight">{course.title}</h3>
              <p className={`mt-3 flex-1 text-sm leading-6 ${course.featured ? "text-white/75" : "text-muted"}`}>
                {course.summary}
              </p>

              <dl className={`mt-6 space-y-3 border-t pt-5 text-sm ${course.featured ? "border-white/10" : "border-line"}`}>
                <div className="flex items-center justify-between gap-3">
                  <dt className={course.featured ? "text-white/60" : "text-muted"}>Davomiyligi</dt>
                  <dd className="text-right font-semibold">{course.duration}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className={course.featured ? "text-white/60" : "text-muted"}>Jadval</dt>
                  <dd className="text-right font-semibold">{course.rhythm}</dd>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <dt className={course.featured ? "text-white/60" : "text-muted"}>Oylik narx</dt>
                  <dd className={`text-right text-lg font-extrabold ${course.featured ? "text-amber" : "text-navy"}`}>
                    {course.price} <span className="text-sm font-bold">so'm</span>
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => choose(course.id)}
                className={`mt-6 inline-flex h-12 items-center justify-center rounded-full text-sm font-bold transition ${
                  course.featured
                    ? "bg-amber text-navy-deep hover:bg-amber-deep"
                    : "bg-navy text-white hover:bg-navy-deep"
                }`}
              >
                Tanlash
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
