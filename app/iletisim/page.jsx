import { MapPin, Phone, Smartphone, Mail, ExternalLink } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { company } from "@/lib/site";

export const metadata = { title: "İletişim" };

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent("Zühtüpaşa Mah. Şefikbey Sok. No:5A Kadıköy İstanbul")}&z=16&output=embed`;

export default function Contact() {
  const items = [
    { icon: MapPin, label: "Adres", value: company.address },
    { icon: Phone, label: "Telefon", value: company.phone, href: company.phoneHref },
    { icon: Smartphone, label: "Mobil", value: company.mobile, href: company.mobileHref },
    { icon: Mail, label: "E-posta", value: company.email, href: `mailto:${company.email}` },
    { icon: ExternalLink, label: "LinkedIn", value: "ETHOS Yangın Danışmanlık", href: company.linkedin, ext: true },
  ];
  return (
    <>
      <PageHero eyebrow="İletişim" title="Bize ulaşın." text="Projeniz ve yangın güvenliği ihtiyaçlarınız hakkında konuşmak için telefon, e-posta ya da form üzerinden iletişime geçebilirsiniz." />
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 className="h-display text-2xl md:text-3xl">İletişim bilgileri</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {items.map(({ icon: I, label, value, href, ext }) => (
                <li key={label} className="flex gap-4 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper text-ember"><I size={20} /></span>
                  <div>
                    <p className="text-sm text-stone">{label}</p>
                    {href ? (
                      <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-semibold hover:text-ember">{value}</a>
                    ) : <p className="font-semibold">{value}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="rounded-2xl border border-line p-6 sm:p-10">
            <h2 className="h-display text-2xl md:text-3xl">Mesaj gönderin</h2>
            <p className="mb-8 mt-2 text-stone">Formu doldurun, size dönüş yapalım.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <section className="border-t border-line">
        <iframe title="ETHOS ofis konumu" src={mapSrc} className="h-[420px] w-full grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}
