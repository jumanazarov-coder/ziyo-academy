import { advantages } from "@/lib/content";

const icons = [
  <svg key="group" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16.5 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3.5 19.5v-1.2A3.3 3.3 0 0 1 6.8 15h2.4a3.3 3.3 0 0 1 3.3 3.3v1.2M14 15.2h1.4a3.1 3.1 0 0 1 3.1 3.1V19.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>,
  <svg key="practice" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8 4.5h8l1 3H7l1-3ZM6 7.5h12v3.2a6 6 0 0 1-12 0V7.5ZM12 16.7V20M9 20h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="result" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4.5 16.5l4.2-4.2 3 3L19.5 7.5M14.5 7.5H19.5V12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="time" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.7" />
    <path d="M12 8.5V12l2.8 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>,
];

export function Advantages() {
  return (
    <section id="afzalliklar" className="scroll-mt-20 bg-mist py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-deep">Ishonch</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">Nega aynan biz?</h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Dars qanday o'tishi va natija qanday tekshirilishi oldindan aytiladi.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {advantages.map((item, index) => (
            <article key={item.title} className="rounded-3xl border border-line bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-amber">{icons[index]}</span>
              <h3 className="mt-4 text-xl font-extrabold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
