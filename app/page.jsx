import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { FloorPlan, Section } from "@/components/Illustrations";
import { services, company } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grid-bg relative overflow-hidden bg-ink text-white">
        <div className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">Can ve Yangın Güvenliği</p>
            <h1 className="mt-5 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Yangın güvenliğinde <span className="text-ember">bağımsız</span> mühendislik.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              Danışmanlık, projelendirme, teknik raporlama ve uygulama denetimini; kurulum ya da malzeme satışından bağımsız, yalnızca teknik gerekliliklere dayanarak sunuyoruz.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/hizmetlerimiz/" className="group inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3.5 font-semibold text-white transition hover:bg-ember-dark">
                Hizmetlerimiz <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
              <Link href="/iletisim/" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:border-white/60">
                İletişime geçin
              </Link>
            </div>
          </div>
          <div className="relative">
            <FloorPlan className="w-full" />
            <p className="mt-2 text-right text-[11px] text-white/35">Temsili kaçış yolu ve sistem yerleşim çizimi</p>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-x grid grid-cols-1 divide-y divide-white/10 text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              ["Kuruluş", company.founded],
              ["Merkez", "Kadıköy, İstanbul"],
              ["Yaklaşım", "Kurulum, satış ve bakım yapmayan bağımsız danışmanlık"],
            ].map(([k, v]) => (
              <div key={k} className="py-5 sm:px-6 sm:first:pl-0">
                <p className="text-white/45">{k}</p>
                <p className="mt-1 font-display font-bold text-white">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HİZMETLER */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Hizmetlerimiz</p>
              <h2 className="h-display mt-3 max-w-2xl text-3xl md:text-5xl">Tasarımdan sahaya, yangın güvenliğinin her aşamasında.</h2>
            </div>
            <Link href="/hizmetlerimiz/" className="group inline-flex items-center gap-1.5 font-semibold text-ink hover:text-ember">
              Tüm hizmetler <ArrowUpRight size={18} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 70} className="bg-white">
                <Link href={`/hizmetlerimiz/#${s.id}`} className="group flex h-full flex-col p-8 transition hover:bg-paper">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-paper text-ember transition group-hover:bg-white">
                    <Icon name={s.icon} size={24} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-stone">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-ember">
                    Detaylar <ArrowRight size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={350} className="bg-coal">
              <Link href="/iletisim/" className="flex h-full flex-col justify-between p-8 text-white">
                <p className="font-display text-xl font-bold leading-snug">Projeniz için hangi hizmete ihtiyacınız olduğundan emin değil misiniz?</p>
                <span className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-ember">Bize danışın <ArrowRight size={16} /></span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* YAKLAŞIM */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Section className="w-full" />
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Yaklaşımımız</p>
            <h2 className="h-display mt-3 text-3xl md:text-5xl">Bağımsızlık, tavsiyenin değeridir.</h2>
            <p className="mt-6 text-lg leading-relaxed text-stone">
              ETHOS kurulum, malzeme satışı ve bakım hizmeti vermez. Bu sayede önerilerimiz bir ürünü ya da işi satmaya değil, yapının ve içindeki insanların güvenliğine odaklanır.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Ticari çıkardan bağımsız teknik değerlendirme",
                "Tasarım, raporlama ve denetimde tek elden mühendislik",
                "İşveren, mimar ve uygulayıcılar arasında tarafsız bir rol",
              ].map((t) => (
                <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 shrink-0 text-ember" size={22} /><span className="font-medium">{t}</span></li>
              ))}
            </ul>
            <Link href="/hakkimizda/" className="group mt-10 inline-flex items-center gap-2 font-semibold hover:text-ember">
              Hakkımızda daha fazlası <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
