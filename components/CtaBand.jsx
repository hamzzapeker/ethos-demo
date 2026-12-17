import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CtaBand() {
  return (
    <section className="bg-paper">
      <Reveal className="container-x flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center md:py-20">
        <div>
          <h2 className="h-display text-3xl md:text-4xl">Projenizde yangın güvenliğini birlikte değerlendirelim.</h2>
          <p className="mt-3 max-w-xl text-stone">Danışmanlık, projelendirme ya da denetim ihtiyacınız için bize ulaşın.</p>
        </div>
        <Link href="/iletisim/" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-ember px-7 py-4 font-semibold text-white transition hover:bg-ember-dark">
          İletişime geçin <ArrowRight size={18} className="transition group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}
