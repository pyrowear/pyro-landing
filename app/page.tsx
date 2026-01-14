"use client";

import { useMemo, useState, useEffect } from "react";
import { saveLead } from "@/lib/lead";

function waLink(message: string) {
  const num = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const base = num ? `https://wa.me/${num}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export default function Landing() {
  const PRICE = 499;
  const PRODUCT = "Doudoune PYRO Essential — Noir";
  const [lang, setLang] = useState<"fr"|"ar">("fr");

  const t = {
    fr: {
      photos: "Photos",
      order: "Commander",
      newdrop: "{t.newdrop}",
      title: PRODUCT,
      subtitle: "{t.subtitle}",
      ship: "Livraison gratuite 24–48h partout au Maroc",
      cod: "Paiement à la livraison (COD)",
      returns: "Retours 7 jours",
      confirm: "{t.confirm}",
      orderNow: "{t.orderNow}",
      fillForm: "{t.fillForm}",
      trustLine: "{t.trustLine}",
      benefitsTitle: "{t.benefitsTitle}",
      formTitle: "{t.formTitle}",
      formSub: "{t.formSub}",
      name: "{t.name}",
      phone: "{t.phone}",
      city: "{t.city}",
      address: "{t.address}",
      send: "{t.send}",
      ask: "{t.ask}",
      faq: "{t.faq}",
      secured: "Paiement sécurisé (COD)",
      carriers: "Transporteurs",
      reviews: "{t.reviews}",
      stock: "Stock limité",
      allMorocco: "Partout au Maroc",
    },
    ar: {
      photos: "الصور",
      order: "اطلب الآن",
      newdrop: "إصدار جديد • ستايل فاخر",
      title: "جاكيط بيرو — أسود",
      subtitle: "سخون وخفيف بجودة ممتازة. لون أسود لامع وستايل نقي للشتاء.",
      ship: "توصيل مجاني 24–48 ساعة لجميع مدن المغرب",
      cod: "الدفع عند الاستلام",
      returns: "إرجاع خلال 7 أيام",
      confirm: "تأكيد عبر واتساب قبل الإرسال",
      orderNow: "اطلب الآن",
      fillForm: "عَمّر الفورمولير",
      trustLine: "⭐ فالمغرب: الدفع عند الاستلام + واتساب + صور حقيقية = ثقة.",
      benefitsTitle: "شنو غادي تاخذ",
      formTitle: "الطلب (الدفع عند الاستلام)",
      formSub: "عَمّر المعلومات → غادي يتحل واتساب برسالة جاهزة.",
      name: "الاسم الكامل",
      phone: "رقم الهاتف (واتساب)",
      city: "المدينة",
      address: "العنوان الكامل",
      send: "أرسل الطلب على واتساب",
      ask: "سول سؤال",
      faq: "أسئلة شائعة",
      secured: "الدفع آمن (عند الاستلام)",
      carriers: "شحن عبر",
      reviews: "آراء الزبناء ⭐⭐⭐⭐⭐",
      stock: "الكمية محدودة",
      allMorocco: "جميع المغرب",
    }
  }[lang];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [size, setSize] = useState("M");
  const [stock, setStock] = useState(17);

  useEffect(()=>{const i=setInterval(()=>setStock(s=>s>3?s-1:s),8000);return()=>clearInterval(i)},[]);

  const msg = useMemo(() => {
    return lang === "fr"
      ? `✅ Commande PYRO WEAR (COD)\n\nProduit: ${PRODUCT}\nPrix: ${PRICE} MAD\nTaille: ${size}\n\nNom: ${name}\nTéléphone: ${phone}\n{t.city}: ${city}\nAdresse: ${address}\n\nMerci de confirmer la disponibilité + livraison gratuite.`
      : `✅ طلب PYRO WEAR (الدفع عند الاستلام)\n\nالمنتج: ${PRODUCT}\nالثمن: ${PRICE} DH (توصيل مجاني)\nالمقاس: ${size}\n\nالاسم: ${name}\nالهاتف: ${phone}\nالمدينة: ${city}\nالعنوان: ${address}\n\nمن فضلك أكد الطلب باش نرسلوه.`;
  }, [name, phone, city, address, size, lang]);

  const goOrder = () => {
    // @ts-ignore
    if (window.fbq) window.fbq("track", "InitiateCheckout", { value: PRICE, currency: "MAD" });
    // @ts-ignore
    if (window.ttq) window.ttq.track("InitiateCheckout", { value: PRICE, currency: "MAD" });
    const lead = {
  id: crypto.randomUUID(),
  createdAt: new Date().toISOString(),
  name,
  phone,
  city,
  address,
  size,
  product: PRODUCT,
  priceMAD: PRICE,
  lang,
} as const;
saveLead(lead);

const url = waLink(msg);
window.open(url, "_blank", "noopener,noreferrer");
window.location.href = "/merci";

  };

  const scrollToOrder = () => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(7,7,7,.8)", backdropFilter: "blur(10px)", borderBottom: "1px solid var(--border)" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontWeight: 900, letterSpacing: 1 }}>PYRO WEAR</div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <a className="btn btn-outline" href="#photos">{t.photos}</a>
            <button className="btn btn-outline" onClick={() => setLang((x) => (x === "fr" ? "ar" : "fr"))}>
              {lang === "fr" ? "AR / دارجة" : "FR"}
            </button>
            <button className="btn" onClick={scrollToOrder}>{t.order}</button>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingBottom: 96, direction: lang === "ar" ? "rtl" : "ltr" }}>
        <section className="card" style={{ padding: 22 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: 18, alignItems: "center" }}>
            <div className="grid" style={{ gap: 14 }}>
              
<div style={{background:'#C98C1D',color:'#111',padding:'8px 12px',borderRadius:12,fontWeight:900,display:'inline-block',marginBottom:10}}>
🔥 {t.stock} : {stock}
</div>

<div className="muted" style={{ letterSpacing: 3, fontSize: 12 }}>{t.newdrop}</div>
              <h1 className="h1">{PRODUCT}</h1>
              <p className="muted" style={{ margin: 0, fontSize: 18 }}>
                {t.subtitle}
              </p>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <span className="badge">🚚 Livraison gratuite 24–48h partout au Maroc</span>
                <span className="badge">💵 Paiement à la livraison (COD)</span>
                <span className="badge">↩️ Retours 7 jours</span>
              </div>

              <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ color: "var(--gold)", fontWeight: 900, fontSize: 26 }}>{PRICE} MAD</div>
                <div className="muted" style={{ fontSize: 13 }}>{t.confirm}</div>
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn" onClick={scrollToOrder}>{t.orderNow}</button>
                <a className="btn btn-outline" href="#order">{t.fillForm}</a>
              </div>

              <div className="muted" style={{ fontSize: 13 }}>
                {t.trustLine}
              </div>
            </div>

            <div style={{ border: "1px solid var(--border)", borderRadius: 18, overflow: "hidden" }}>
              <img src="/puffer/1.jpg" alt="PYRO WEAR" style={{ width: "100%", height: 460, objectFit: "cover", display: "block" }} />
            </div>
          </div>
        </section>

        <section className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", marginTop: 16 }}>
          {[
            ["Qualité Premium", "Finition propre, coutures solides."],
            ["Chaleur & Confort", "Isolation légère pour la ville."],
            ["Paiement COD", "Tu paies quand tu reçois."],
            ["Livraison rapide", "24–48h selon la ville."],
          ].map(([t, d]) => (
            <div key={t} className="card" style={{ padding: 16 }}>
              <div style={{ fontWeight: 900 }}>{t}</div>
              <div className="muted" style={{ marginTop: 8 }}>{d}</div>
            </div>
          ))}
        </section>
<section className="card" style={{ padding: 16, marginTop: 16 }}>
  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      <span className="badge">🛡️ {t.secured}</span>
      <span className="badge">📍 {t.allMorocco}</span>
    </div>
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      <span className="muted" style={{ fontSize: 12, letterSpacing: 1 }}>{t.carriers}:</span>
      <span className="badge">AMANA</span>
      <span className="badge">JIBLI</span>
      <span className="badge">CATHEdIS</span>
    </div>
  </div>
</section>

<section id="photos" style={{ marginTop: 22 }}>
          <h2 className="h2">{t.photos}</h2>
          <p className="muted" style={{ marginTop: 8 }}>
            Remplace les images par tes photos si tu veux (garde 1.jpg..6.jpg).
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
            {["/puffer/1.jpg","/puffer/2.jpg","/puffer/3.jpg","/puffer/4.jpg","/puffer/5.jpg","/puffer/6.jpg"].map((src) => (
              <div key={src} style={{ border: "1px solid var(--border)", borderRadius: 18, overflow: "hidden" }}>
                <img src={src} alt="PYRO WEAR" style={{ width: "100%", height: 340, objectFit: "cover", display: "block" }} />
              </div>
            ))}
          </div>
        </section>

        <section className="card" style={{ padding: 18, marginTop: 22 }}>
          <h2 className="h2">{t.benefitsTitle}</h2>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", marginTop: 14 }}>
            {[
              ["Tissu déperlant", "Résiste aux petites pluies + vent."],
              ["Col montant", "Protection + look premium."],
              ["Style noir brillant", "Facile à porter avec tout."],
              ["Confort quotidien", "Idéal pour ville / sorties."],
            ].map(([t, d]) => (
              <div key={t} style={{ border: "1px solid var(--border)", borderRadius: 16, padding: 14 }}>
                <div style={{ fontWeight: 900 }}>{t}</div>
                <div className="muted" style={{ marginTop: 8 }}>{d}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="order" className="card" style={{ padding: 18, marginTop: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <div>
              <h2 className="h2">{t.formTitle}</h2>
              <div className="muted" style={{ marginTop: 8 }}>
                {t.formSub}
              </div>
            </div>
            <div style={{ color: "var(--gold)", fontWeight: 900, fontSize: 22 }}>{PRICE} MAD</div>
          </div>

          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", marginTop: 14 }}>
            <input className="input" placeholder="{t.name}" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="input" placeholder="{t.phone}" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <input className="input" placeholder="{t.city}" value={city} onChange={(e) => setCity(e.target.value)} />
            <input className="input" placeholder="{t.address}" value={address} onChange={(e) => setAddress(e.target.value)} />
            <select className="input" value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="S">Taille S</option>
              <option value="M">Taille M</option>
              <option value="L">Taille L</option>
              <option value="XL">Taille XL</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
            <button className="btn" onClick={goOrder} disabled={!name || !phone || !city || !address}>
              {t.send}
            </button>
            <a className="btn btn-outline" href={waLink(`Bonjour PYRO WEAR, je veux commander en COD: ${PRODUCT} (${PRICE} MAD).`)}>
              {t.ask}
            </a>
          </div>

          <div className="muted" style={{ marginTop: 10, fontSize: 13 }}>
            Retours 7 jours • Confirmation WhatsApp • Livraison 24–48h
          </div>
        </section>

        <section style={{ marginTop: 22 }}>
          <h2 className="h2">{t.faq}</h2>
          <div className="grid" style={{ marginTop: 12 }}>
            {[
              ["C’est quoi COD ?", "Paiement à la livraison : tu paies quand tu reçois."],
              ["Délais de livraison ?", "24–48h selon la ville (Maroc)."],
              ["Retours ?", "Sous 7 jours après réception, produit neuf."],
              ["Confirmation ?", "On confirme par WhatsApp avant expédition."],
            ].map(([q, a]) => (
              <div key={q} className="card" style={{ padding: 14 }}>
                <div style={{ fontWeight: 900 }}>{q}</div>
                <div className="muted" style={{ marginTop: 8 }}>{a}</div>
              </div>
            ))}
          </div>
        </section>

        <footer className="muted" style={{ marginTop: 30, paddingBottom: 30, fontSize: 13 }}>
          © {new Date().getFullYear()} PYRO WEAR • Maroc • Livraison gratuite partout • COD
        </footer>

        {/* SOCIAL PROOF */}
        <section className="card" style={{ padding: 18, marginTop: 22 }}>
          <h2 className="h2">{t.reviews}</h2>
          <div className="grid" style={{ marginTop: 12 }}>
            <div className="card" style={{ padding: 12 }}>
              <strong>Yassine – Casablanca</strong>
              <p className="muted">Qualité top, livraison rapide. Très satisfait 👍</p>
            </div>
            <div className="card" style={{ padding: 12 }}>
              <strong>Omar – Rabat</strong>
              <p className="muted">Exactement comme les photos, chaude et stylée.</p>
            </div>
            <div className="card" style={{ padding: 12 }}>
              <strong>Hamza – Agadir</strong>
              <p className="muted">Service sérieux, paiement à la livraison. Je recommande.</p>
            </div>
          </div>
        </section>

      </main>

      <div className="stickyCta">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div>
            <div style={{ fontWeight: 900 }}>PYRO Essential — {PRICE} MAD</div>
            <div className="muted" style={{ fontSize: 12 }}>Livraison gratuite 24–48h partout au Maroc • Livraison gratuite partout • COD</div>
          </div>
          <button className="btn" onClick={scrollToOrder}>{t.order}</button>
        </div>
      </div>
    </>
  );
}
