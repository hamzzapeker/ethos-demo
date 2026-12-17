import Link from "next/link";
import { MapPin, Phone, Smartphone, Mail, ExternalLink, Info } from "lucide-react";
import Logo from "./Logo";
import { company, nav, services } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light className="h-7 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Can ve yangın güvenliği alanında bağımsız danışmanlık, projelendirme, raporlama ve denetim hizmetleri.
          </p>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold text-white">Kurumsal</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold text-white">Hizmetler</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => <li key={s.id}><Link className="hover:text-white" href={`/hizmetlerimiz/#${s.id}`}>{s.title.replace("Yangın Güvenliği ", "")}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold text-white">İletişim</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-ember" />{company.address}</li>
            <li><a className="flex gap-3 hover:text-white" href={company.phoneHref}><Phone size={18} className="text-ember" />{company.phone}</a></li>
            <li><a className="flex gap-3 hover:text-white" href={company.mobileHref}><Smartphone size={18} className="text-ember" />{company.mobile}</a></li>
            <li><a className="flex gap-3 hover:text-white" href={`mailto:${company.email}`}><Mail size={18} className="text-ember" />{company.email}</a></li>
            <li><a className="flex gap-3 hover:text-white" href={company.linkedin} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} className="text-ember" />LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {company.legal}</p>
          <p className="flex items-start gap-2 md:items-center">
            <Info size={14} className="mt-0.5 shrink-0 md:mt-0" />
            Bu site ETHOS'un resmi web sitesi değildir; Hamza Peker tarafından hazırlanmış bağımsız bir demo çalışmasıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
