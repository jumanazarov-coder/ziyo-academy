const stats = [
  { value: "1200+", label: "bitiruvchi" },
  { value: "15+", label: "ustoz" },
  { value: "92%", label: "natija" },
];

const promises = [
  "Birinchi dars bepul — avval sinaysiz, keyin qaror qilasiz",
  "Kichik guruh: har bir o'quvchiga ustoz vaqti yetadi",
  "Oylik to'lov, yashirin qo'shimcha xarajat yo'q",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-deep text-white">
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-80 w-80 rounded-full bg-amber/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-8%] h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="mb-5 inline-flex rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-amber">
            Toshkent · IELTS va IT kurslari
          </p>
          <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            6 oyda <span className="text-amber">IELTS 7.0+</span> yoki zamonaviy{" "}
            <span className="text-amber">IT kasbini</span> egallang
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Ziyo Academy'da tajribali ustozlar, jonli amaliyot va kichik guruh bilan o'qiysiz.
            Maqsadingiz ball bo'lsin yoki yangi kasb — yo'l aniq, birinchi qadam bepul.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#ariza"
              className="inline-flex items-center justify-center rounded-full bg-amber px-6 py-3.5 text-center text-base font-bold text-navy-deep shadow-[0_10px_30px_-12px_rgba(245,180,0,0.9)] transition hover:bg-amber-deep"
            >
              Bepul sinov darsiga yozilish
            </a>
            <a
              href="#kurslar"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-center text-base font-semibold text-white transition hover:bg-white/10"
            >
              Kurslarni ko'rish
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:max-w-lg">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-extrabold text-white sm:text-3xl">{stat.value}</dt>
                <dd className="mt-1 text-xs font-medium text-white/65 sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber">Nima olasiz</p>
          <p className="mt-3 text-2xl font-extrabold leading-snug">
            Sinov darsidan keyin mos guruhni birga tanlaymiz
          </p>
          <ul className="mt-6 space-y-4">
            {promises.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-white/80">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber text-navy-deep">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3 7.2l2.4 2.4L11 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
