import { Target, Eye, ShieldOff } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { Detail } from "@/components/Illustrations";
import { company } from "@/lib/site";

export const metadata = { title: "Hakkımızda" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="Hakkımızda" title="Can ve yangın güvenliğinde uzman, bağımsız bir mühendislik şirketi."
        text={`${company.founded} yılında İstanbul'da kurulan ETHOS, yangın güvenliği alanında danışmanlık, tasarım ve denetim hizmetleri sunar.`} />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="eyebrow">Biz kimiz</p>
            <h2 className="h-display mt-3 text-3xl md:text-4xl">Mühendislik ve mimarlık bakışıyla yangın güvenliği.</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-stone">
              <p>ETHOS Yangın Danışmanlık; can ve yangın güvenliği konularında uzman ve bağımsız kimliği ile danışmanlık, tasarım (projelendirme), raporlama, ihale belgeleri hazırlama, deneme ve uygulama denetimi gibi mühendislik hizmetleri sunmaya adanmış bir mühendislik ve mimarlık şirketidir.</p>
              <p>Bağımsızlığı gereği ETHOS; kurulum, malzeme satışı ve bakım gibi konularda hizmet vermez. Bu, verdiğimiz her teknik kararın yalnızca yapının ve kullanıcılarının güvenliğine dayanması anlamına gelir.</p>
            </div>
          </Reveal>
          <Reveal delay={120} className="grid-bg flex items-center justify-center rounded-2xl bg-ink p-10">
            <Detail className="w-full max-w-sm" />
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Bağımsız mühendislik anlayışı</p>
            <h2 className="h-display mt-3 max-w-2xl text-3xl md:text-4xl">Neden bağımsızlık?</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: ShieldOff, t: "Satış yok", d: "Ürün ya da sistem satmadığımız için önerilerimiz herhangi bir markaya veya tedarikçiye bağlı değildir." },
              { icon: Eye, t: "Tarafsız gözlem", d: "Uygulama yapmadığımız için denetim ve deneme süreçlerinde gerçekten tarafsız bir göz olabiliriz." },
              { icon: Target, t: "Teknik odak", d: "Kararlarımızı yalnızca teknik gereklilikler, mevzuat ve yapının kendine özgü riskleri belirler." },
            ].map(({ icon: I, t, d }, i) => (
              <Reveal key={t} delay={i * 90} className="rounded-2xl border border-line bg-white p-8">
                <I className="text-ember" size={28} strokeWidth={1.75} />
                <h3 className="mt-5 font-display text-xl font-bold">{t}</h3>
                <p className="mt-2 leading-relaxed text-stone">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl bg-ink p-10 text-white">
            <p className="eyebrow">Misyonumuz</p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug">Yapılarda can ve yangın güvenliğini, ticari çıkardan bağımsız mühendislik hizmetleriyle en doğru şekilde sağlamak.</p>
          </Reveal>
          <Reveal delay={100} className="rounded-2xl border border-line p-10">
            <p className="eyebrow">Vizyonumuz</p>
            <p className="mt-4 font-display text-2xl font-bold leading-snug">Yangın güvenliği alanında güvenilirliği ve tarafsızlığıyla tercih edilen bağımsız danışmanlık şirketi olmak.</p>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
