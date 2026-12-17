"use client";
import { useState } from "react";
import { Send, Info, CheckCircle2 } from "lucide-react";

const field = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-stone/60 focus:border-coal focus:ring-4 focus:ring-coal/5";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const err = {};
    if (!d.name?.trim()) err.name = "Lütfen adınızı yazın.";
    if (!/^\S+@\S+\.\S+$/.test(d.email || "")) err.email = "Geçerli bir e-posta adresi yazın.";
    if (!d.message?.trim() || d.message.trim().length < 10) err.message = "Mesajınız en az 10 karakter olmalı.";
    if (!d.kvkk) err.kvkk = "Devam etmek için onay gerekli.";
    setErrors(err);
    if (Object.keys(err).length) return;
    // Demo: hiçbir veri gönderilmez veya saklanmaz.
    setSent(true);
    e.currentTarget.reset();
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start rounded-2xl border border-line bg-paper p-8">
        <CheckCircle2 className="text-ember" size={32} />
        <h3 className="mt-4 font-display text-xl font-bold">Form doğrulandı</h3>
        <p className="mt-2 leading-relaxed text-stone">Bu bir demo çalışması olduğu için mesajınız iletilmedi ve hiçbir bilgi kaydedilmedi. Gerçek iletişim için telefon veya e-posta adresini kullanabilirsiniz.</p>
        <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold underline underline-offset-4 hover:text-ember">Formu tekrar göster</button>
      </div>
    );
  }

  const Err = ({ k }) => errors[k] ? <p className="mt-1.5 text-sm text-ember-dark">{errors[k]}</p> : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Ad Soyad *</label>
          <input id="name" name="name" className={field} placeholder="Adınız ve soyadınız" autoComplete="off" />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-semibold">Firma</label>
          <input id="company" name="company" className={field} placeholder="Firma adı (isteğe bağlı)" autoComplete="off" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">E-posta *</label>
          <input id="email" name="email" type="email" className={field} placeholder="ornek@firma.com" autoComplete="off" />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor="topic" className="mb-1.5 block text-sm font-semibold">Konu</label>
          <select id="topic" name="topic" className={field} defaultValue="">
            <option value="" disabled>Bir hizmet seçin</option>
            <option>Yangın güvenliği danışmanlığı</option>
            <option>Tasarım ve projelendirme</option>
            <option>Teknik raporlama</option>
            <option>İhale belgeleri</option>
            <option>Deneme ve uygulama denetimi</option>
            <option>Diğer</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Mesajınız *</label>
        <textarea id="message" name="message" rows={5} className={field} placeholder="Projeniz ve ihtiyacınız hakkında kısaca bilgi verin." />
        <Err k="message" />
      </div>
      <div>
        <label className="flex items-start gap-3 text-sm text-stone">
          <input type="checkbox" name="kvkk" className="mt-0.5 h-4 w-4 accent-[#e0641c]" />
          Kişisel verilerimin talebime dönüş yapılması amacıyla işlenmesini kabul ediyorum.
        </label>
        <Err k="kvkk" />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-7 py-3.5 font-semibold text-white transition hover:bg-ember-dark">
          Gönder <Send size={17} />
        </button>
        <p className="flex items-center gap-2 text-xs text-stone"><Info size={14} /> Demo: form gönderim yapmaz, veri saklanmaz.</p>
      </div>
    </form>
  );
}
