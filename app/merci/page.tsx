export default function Merci() {
  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <section className="card" style={{ padding: 18 }}>
        <h1 className="h1">Merci ✅</h1>
        <p className="muted" style={{ marginTop: 12 }}>
          Votre demande a été envoyée sur WhatsApp. Nous confirmons la commande avant expédition.
        </p>
        <div className="grid" style={{ marginTop: 14 }}>
          <div className="card" style={{ padding: 14 }}>
            <strong>Étape 1</strong>
            <div className="muted">Répondre sur WhatsApp pour confirmer la taille + adresse.</div>
          </div>
          <div className="card" style={{ padding: 14 }}>
            <strong>Étape 2</strong>
            <div className="muted">Livraison gratuite 24–48h partout au Maroc.</div>
          </div>
          <div className="card" style={{ padding: 14 }}>
            <strong>Étape 3</strong>
            <div className="muted">Paiement à la livraison (COD).</div>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <a className="btn" href="/">Retour à la page</a>
        </div>
      </section>
    </main>
  );
}
