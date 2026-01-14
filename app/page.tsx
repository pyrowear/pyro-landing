'use client';

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Lang = "fr" | "ar";

const PRICE = 449;

const copy = {
  fr: {
    topBadge: "Livraison partout au Maroc • Paiement à la livraison (COD)",
    brandLine: "PYRO WEAR",
    heroTitle: "Veste Puffer Noir — Édition Luxe",
    heroSub: "Chaud, brillant, coupe premium. Stock limité — commande aujourd’hui et paye à la livraison.",
    ctaPrimary: "Commander maintenant",
    ctaSecondary: "Voir les photos",
    trust1: "Paiement sécurisé (COD)",
    trust2: "Livraison 24–72h",
    trust3: "Échange 48h*",
    offerTitle: "Offre du jour",
    offerLine: `Prix final : ${PRICE} DH • Livraison moyenne : 40 DH`,
    stockLeft: "Stock limité",
    featuresTitle: "Pourquoi ça se vend",
    f1t: "Look premium",
    f1d: "Finition brillante + col montant : effet luxe immédiat.",
    f2t: "Chaud & léger",
    f2d: "Confort d’hiver sans être lourd.",
    f3t: "Coupe facile",
    f3d: "Va avec jean, cargo, survêt. Style instantané.",
    f4t: "COD Maroc",
    f4d: "Tu payes seulement quand tu reçois.",
    galleryTitle: "Photos du produit",
    formTitle: "Commande rapide (COD)",
    formSub: "Remplis le formulaire — on confirme par WhatsApp.",
    name: "Nom complet",
    phone: "Téléphone (WhatsApp)",
    city: "Ville",
    address: "Adresse",
    size: "Taille",
    sizeHint: "Choisis ta taille",
    sizes: ["S", "M", "L", "XL"],
    submit: "Envoyer ma commande",
    note: "En envoyant, tu acceptes d’être contacté pour confirmer la livraison.",
    reviewsTitle: "Avis clients",
    faqTitle: "Questions fréquentes",
    faq1q: "Est-ce que je paye avant ?",
    faq1a: "Non. Paiement à la livraison (COD) partout au Maroc.",
    faq2q: "Délai de livraison ?",
    faq2a: "En général 24–72h selon la ville.",
    faq3q: "Et si la taille ne va pas ?",
    faq3a: "On peut échanger (selon disponibilité) — contacte-nous dès réception.",
    transporters: "Transporteurs",
    thanksRedirect: "Merci ! On a bien reçu ta commande.",
    currency: "DH",
  },
  ar: {
    topBadge: "التوصيل لجميع مدن المغرب • الدفع عند الاستلام",
    brandLine: "PYRO WEAR",
    heroTitle: "جاكيت بوفر أسود — نسخة فاخرة",
    heroSub: "دافئ، لامع، وقَصّة بريميوم. الكمية محدودة — طلب اليوم والدفع عند الاستلام.",
    ctaPrimary: "أطلب الآن",
    ctaSecondary: "شوف الصور",
    trust1: "الدفع الآمن عند الاستلام",
    trust2: "توصيل 24–72 ساعة",
    trust3: "تبديل 48 ساعة*",
    offerTitle: "عرض اليوم",
    offerLine: `الثمن النهائي: ${PRICE} درهم • التوصيل متوسط: 40 درهم`,
    stockLeft: "الكمية محدودة",
    featuresTitle: "علاش كيتباع بزاف",
    f1t: "ستايل فاخر",
    f1d: "لمعة مع ياقة طالعة = شكل بريميوم.",
    f2t: "دافئ وخفيف",
    f2d: "مناسب للبرد بلا ما يكون تقيل.",
    f3t: "كيجي مع كلشي",
    f3d: "جينز، كارگو، سروال رياضي… ستايل ساهل.",
    f4t: "COD المغرب",
    f4d: "كتخلص غير ملي توصلك السلعة.",
    galleryTitle: "صور المنتج",
    formTitle: "طلب سريع (COD)",
    formSub: "عَمّر البيانات وغادي نأكدّو معاك فالواتساب.",
    name: "الاسم الكامل",
    phone: "رقم الهاتف (واتساب)",
    city: "المدينة",
    address: "العنوان",
    size: "المقاس",
    sizeHint: "اختار المقاس",
    sizes: ["S", "M", "L", "XL"],
    submit: "رسل طلبي",
    note: "بالإرسال كتوافق نتواصلو معاك لتأكيد التوصيل.",
    reviewsTitle: "آراء الزبناء",
    faqTitle: "أسئلة شائعة",
    faq1q: "واش كنخلص قبل ؟",
    faq1a: "لا. الدفع عند الاستلام فالمغرب كامل.",
    faq2q: "شحال كتوصل ؟",
    faq2a: "غالباً 24–72 ساعة على حسب المدينة.",
    faq3q: "إلا ما جاش المقاس ؟",
    faq3a: "التبديل ممكن (حسب المتوفر) — تواصل معنا مباشرة من بعد الاستلام.",
    transporters: "شركات التوصيل",
    thanksRedirect: "شكراً! توصلنا بالطلب ديالك.",
    currency: "DH",
  },
} as const;

function cn(...c: (string | false | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export default function Page() {
  const [lang, setLang] = useState<Lang>("fr");
  const t = copy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const [stock, setStock] = useState<number>(() => {
    // pseudo-random but stable per day
    const d = new Date();
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
    const base = 21 + (seed % 13); // 21-33
    return base;
  });

  // Decrease stock a bit over time (front-end only, for urgency UX)
  useEffect(() => {
    const id = setInterval(() => {
      setStock((s) => (s > 7 ? s - (Math.random() < 0.35 ? 1 : 0) : s));
    }, 9000);
    return () => clearInterval(id);
  }, []);

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "212669727973";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [size, setSize] = useState("");

  const msg = useMemo(() => {
    const lines = [
      "🔥 PYRO WEAR — Commande",
      `Produit: Veste Puffer Noir (Luxe)`,
      `Prix: ${PRICE} DH`,
      `Nom: ${name}`,
      `Téléphone: ${phone}`,
      `Ville: ${city}`,
      `Adresse: ${address}`,
      `Taille: ${size}`,
      `Paiement: COD (à la livraison)`,
    ];
    return lines.join("\n");
  }, [name, phone, city, address, size]);

  const openWhatsAppAndRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    // basic validation
    if (!name || !phone || !city || !address || !size) return;
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    // Local save for admin dashboard (client-side)
    try {
      const raw = localStorage.getItem("pyro_orders") || "[]";
      const arr = JSON.parse(raw);
      arr.unshift({
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        name, phone, city, address, size,
        price: PRICE
      });
      localStorage.setItem("pyro_orders", JSON.stringify(arr.slice(0, 300)));
    } catch {}
    window.location.href = "/merci";
  };

  return (
    <div style={{ direction: dir }}>
      {/* Top bar */}
      <div style={{ borderBottom: "1px solid rgba(11,12,14,.08)", background: "rgba(255,255,255,.75)", backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 30 }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingTop: 14, paddingBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Image src="/pyro-logo-header.png" alt="PYRO WEAR" width={140} height={56} style={{ height: 44, width: "auto" }} priority />
            <span className="badge">{t.topBadge}</span>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button className={cn("btn-outline")} style={{ padding: "10px 12px", borderRadius: 999 }} onClick={() => setLang("fr")}>
              FR
            </button>
            <button className={cn("btn")} style={{ padding: "10px 12px" }} onClick={() => setLang("ar")}>
              AR
            </button>
          </div>
        </div>
      </div>

      <main className="container" style={{ paddingTop: 26, paddingBottom: 90 }}>
        {/* HERO */}
        <section className="grid" style={{ alignItems: "stretch" }}>
          <div style={{ gridColumn: "span 6" }}>
            <div className="card" style={{ padding: 22, height: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap" }}>
                <div>
                  <div className="muted" style={{ fontWeight: 800, letterSpacing: ".16em", textTransform: "uppercase", fontSize: 12 }}>
                    {t.brandLine}
                  </div>
                  <h1 className="h1" style={{ marginTop: 10, marginBottom: 10 }}>
                    {t.heroTitle}
                  </h1>
                  <p className="muted" style={{ fontSize: 15, lineHeight: 1.6, margin: 0 }}>
                    {t.heroSub}
                  </p>
                </div>

                <div className="badge" style={{ alignSelf: "flex-start" }}>
                  <span style={{ fontWeight: 900 }}>{t.stockLeft}</span>
                  <span style={{ fontWeight: 900 }}>{stock}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
                <a href="#commande" className="btn" style={{ textDecoration: "none" }}>{t.ctaPrimary}</a>
                <a href="#photos" className="btn-outline" style={{ textDecoration: "none", borderRadius: 999, padding: "12px 18px", fontWeight: 900 }}>{t.ctaSecondary}</a>
              </div>

              <div className="card" style={{ padding: 16, borderRadius: 14, boxShadow: "none", background: "rgba(11,12,14,.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: 900 }}>{t.offerTitle}</div>
                    <div className="muted" style={{ marginTop: 4 }}>{t.offerLine}</div>
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 1000, letterSpacing: "-.02em" }}>
                    {PRICE} <span style={{ fontSize: 14, fontWeight: 900 }}>{t.currency}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <span className="badge">🛡️ {t.trust1}</span>
                <span className="badge">🚚 {t.trust2}</span>
                <span className="badge">↔️ {t.trust3}</span>
              </div>

              <div className="muted" style={{ fontSize: 12 }}>
                * Échange selon disponibilité. Contacte-nous dès réception.
              </div>
            </div>
          </div>

          <div style={{ gridColumn: "span 6" }}>
            <div className="card" style={{ padding: 12, height: "100%" }}>
              <div className="grid" style={{ gap: 12 }}>
                <div style={{ gridColumn: "span 12" }}>
                  <Image src="/product/front.jpg" alt="Veste PYRO - face" width={1100} height={760} style={{ width: "100%", height: "auto", borderRadius: 14 }} priority />
                </div>
                <div style={{ gridColumn: "span 6" }}>
                  <Image src="/product/model.jpg" alt="Veste PYRO - porté" width={800} height={900} style={{ width: "100%", height: "auto", borderRadius: 14 }} />
                </div>
                <div style={{ gridColumn: "span 6" }}>
                  <Image src="/product/back.jpg" alt="Veste PYRO - dos" width={800} height={900} style={{ width: "100%", height: "auto", borderRadius: 14 }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section style={{ marginTop: 22 }}>
          <div className="card" style={{ padding: 20 }}>
            <h2 className="h2" style={{ margin: 0 }}>{t.featuresTitle}</h2>
            <div className="grid" style={{ marginTop: 14 }}>
              {[
                { t: t.f1t, d: t.f1d, icon: "✨" },
                { t: t.f2t, d: t.f2d, icon: "🧊" },
                { t: t.f3t, d: t.f3d, icon: "🧥" },
                { t: t.f4t, d: t.f4d, icon: "💬" },
              ].map((it, idx) => (
                <div key={idx} style={{ gridColumn: "span 3" }} className="card">
                  <div style={{ padding: 16 }}>
                    <div className="badge" style={{ marginBottom: 10 }}>{it.icon} {it.t}</div>
                    <div className="muted" style={{ lineHeight: 1.6 }}>{it.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section id="photos" style={{ marginTop: 22 }}>
          <div className="card" style={{ padding: 20 }}>
            <h2 className="h2" style={{ margin: 0 }}>{t.galleryTitle}</h2>
            <div className="grid" style={{ marginTop: 14 }}>
              <div style={{ gridColumn: "span 4" }}>
                <Image src="/product/angle.jpg" alt="Angle" width={900} height={900} style={{ width: "100%", height: "auto", borderRadius: 14 }} />
              </div>
              <div style={{ gridColumn: "span 4" }}>
                <Image src="/product/detail.jpg" alt="Détail" width={900} height={900} style={{ width: "100%", height: "auto", borderRadius: 14 }} />
              </div>
              <div style={{ gridColumn: "span 4" }}>
                <Image src="/product/side.jpg" alt="Profil" width={900} height={900} style={{ width: "100%", height: "auto", borderRadius: 14 }} />
              </div>
            </div>
          </div>
        </section>

        {/* FORM */}
        <section id="commande" style={{ marginTop: 22 }}>
          <div className="grid" style={{ alignItems: "stretch" }}>
            <div style={{ gridColumn: "span 7" }}>
              <div className="card" style={{ padding: 20, height: "100%" }}>
                <h2 className="h2" style={{ margin: 0 }}>{t.formTitle}</h2>
                <p className="muted" style={{ marginTop: 8, marginBottom: 18 }}>{t.formSub}</p>

                <form onSubmit={openWhatsAppAndRedirect} style={{ display: "grid", gap: 12 }}>
                  <input className="input" placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} />
                  <input className="input" placeholder={t.phone} value={phone} onChange={(e) => setPhone(e.target.value)} />
                  <div className="grid">
                    <div style={{ gridColumn: "span 6" }}>
                      <input className="input" placeholder={t.city} value={city} onChange={(e) => setCity(e.target.value)} />
                    </div>
                    <div style={{ gridColumn: "span 6" }}>
                      <select value={size} onChange={(e) => setSize(e.target.value)}>
                        <option value="">{t.sizeHint}</option>
                        {t.sizes.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <input className="input" placeholder={t.address} value={address} onChange={(e) => setAddress(e.target.value)} />

                  <button className="btn" type="submit">{t.submit}</button>
                  <div className="muted" style={{ fontSize: 12 }}>{t.note}</div>
                </form>
              </div>
            </div>

            <div style={{ gridColumn: "span 5" }}>
              <div className="card" style={{ padding: 20, height: "100%" }}>
                <div className="badge" style={{ marginBottom: 12 }}>🛡️ {t.trust1}</div>
                <div className="badge" style={{ marginBottom: 12 }}>🚚 {t.transporters}: AMANA • JIBLI • CAT</div>
                <div className="card" style={{ padding: 16, boxShadow: "none", background: "rgba(11,12,14,.02)" }}>
                  <div style={{ fontWeight: 900, marginBottom: 8 }}>{t.reviewsTitle}</div>
                  {[
                    { n: "Yassine • Casablanca", s: "★★★★★", t: "Qualité top, coupe propre. Livraison rapide." },
                    { n: "Imane • Rabat", s: "★★★★★", t: "Le tissu est premium, ça tient bien chaud." },
                    { n: "Hamza • Marrakech", s: "★★★★★", t: "Très stylée. COD pratique." },
                  ].map((r, i) => (
                    <div key={i} style={{ padding: "10px 0", borderTop: i === 0 ? "none" : "1px solid rgba(11,12,14,.08)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                        <div style={{ fontWeight: 900 }}>{r.n}</div>
                        <div>{r.s}</div>
                      </div>
                      <div className="muted" style={{ marginTop: 4 }}>{r.t}</div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 14 }} className="card">
                  <div style={{ padding: 16 }}>
                    <div style={{ fontWeight: 900, marginBottom: 8 }}>{t.faqTitle}</div>
                    {[
                      { q: t.faq1q, a: t.faq1a },
                      { q: t.faq2q, a: t.faq2a },
                      { q: t.faq3q, a: t.faq3a },
                    ].map((it, i) => (
                      <div key={i} style={{ padding: "10px 0", borderTop: i === 0 ? "none" : "1px solid rgba(11,12,14,.08)" }}>
                        <div style={{ fontWeight: 900 }}>{it.q}</div>
                        <div className="muted" style={{ marginTop: 4 }}>{it.a}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ marginTop: 26 }}>
          <div className="card" style={{ padding: 18, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Image src="/pyro-logo-header.png" alt="PYRO WEAR" width={120} height={48} style={{ height: 36, width: "auto" }} />
              <div className="muted" style={{ fontSize: 12 }}>© {new Date().getFullYear()} PYRO WEAR</div>
            </div>
            <a className="btn-outline" href="#commande" style={{ borderRadius: 999, padding: "10px 14px", textDecoration: "none", fontWeight: 900 }}>
              {t.ctaPrimary}
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
