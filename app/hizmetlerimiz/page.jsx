import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { services } from "@/lib/site";

export const metadata = { title: "Hizmetlerimiz" };

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Hizmetlerimiz" title="Yangın güvenliğinde uçtan uca mühendislik hizmetleri."
        text="Danışmanlıktan projelendirmeye, raporlamadan sahadaki denetime kadar tüm hizmetlerimizi bağımsız bir taraf olarak sunuyoruz." />
      <section className="py-12 md:py-20">
        <div className="container-x divide-y divide-line">
          {services.map((s, i) => (
            <Reveal key={s.id} as="article" className="grid scroll-mt-24 gap-8 py-12 md:grid-cols-[80px_1fr_1fr] md:gap-10" >
              <div id={s.id} className="flex items-start gap-4 md:block">
                <span className="font-display text-sm font-bold text-stone">0{i + 1}</span>
                <span className="mt-0 flex h-12 w-12 items-center justify-center rounded-xl bg-paper text-ember md:mt-3">
                  <Icon name={s.icon} size={24} strokeWidth={1.75} />
                </span>
              </div>
              <div>
                <h2 className="h-display text-2xl md:text-3xl">{s.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-stone">{s.body}</p>
              </div>
              <ul className="space-y-3 self-center rounded-2xl bg-paper p-7">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 font-medium"><Check size={20} className="mt-0.5 shrink-0 text-ember" />{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
