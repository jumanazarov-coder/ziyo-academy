import { Logo } from "@/components/logo";
import { contacts } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
            IELTS va zamonaviy IT kasblari bo'yicha Toshkentdagi o'quv markaz.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold text-amber">Manzil</p>
          <p className="mt-2 text-sm leading-6 text-white/80">{contacts.address}</p>
        </div>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-bold text-amber">Telefon</p>
            <a href={contacts.phoneHref} className="mt-2 inline-block text-sm font-semibold text-white hover:text-amber">
              {contacts.phone}
            </a>
          </div>
          <div>
            <p className="text-sm font-bold text-amber">Ish vaqti</p>
            <p className="mt-2 text-sm text-white/80">{contacts.hours}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/45 sm:px-6">
          © 2026 Ziyo Academy. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
}
