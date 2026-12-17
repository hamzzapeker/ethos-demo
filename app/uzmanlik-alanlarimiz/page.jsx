import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { Section } from "@/components/Illustrations";
import { expertise } from "@/lib/site";

export const metadata = { title: "Uzmanlık Alanlarımız" };

export default function Expertise() {
  return (
    <>
      <PageHero eyebrow="Uzmanlık Alanlarımız" title="Yangın mühendisliği, danışmanlık ve sistem projelendirme."
        text="Uzmanlığımız; yangının yapı içindeki davranışını anlamak ve güvenliği tasarımın en başından ele almak üzerine kurulu." />
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {expertise.map((e, i) => (
            <Reveal key={e.title} delay={i * 90} className="group rounded-2xl border border-line p-8 transition hover:border-coal">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-ink text-white transition group-hover:bg-ember">
                <Icon name={e.icon} size={26} strokeWidth={1.75} />
              </span>
              <h2 className="mt-6 font-display text-xl font-bold">{e.title}</h2>
              <p className="mt-3 leading-relaxed text-stone">{e.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="border-t border-line py-20 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Uzmanlık konularımız</p>
            <h2 className="h-display mt-3 text-3xl md:text-4xl">Güvenlik, tasarımın sonradan eklenen bir katmanı değildir.</h2>
            <p className="mt-6 text-lg leading-relaxed text-stone">Yangın güvenliğini mimari, mekanik ve elektrik disiplinleriyle birlikte, projenin ilk aşamalarından itibaren ele alıyoruz.</p>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {["Yangın Mühendisliği", "Yangın Danışmanlığı", "Yangın Sistemleri Projelendirme"].map((t) => (
                <span key={t} className="rounded-full border border-coal/15 bg-white px-4 py-2 text-sm font-semibold">{t}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}><Section className="w-full" /></Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
