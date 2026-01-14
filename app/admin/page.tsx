"use client";

import { useEffect, useMemo, useState } from "react";
import { clearLeads, getLeads, Lead } from "@/lib/lead";

function toCSV(rows: Lead[]) {
  const header = ["createdAt","name","phone","city","address","size","product","priceMAD","lang"];
  const lines = [header.join(",")].concat(
    rows.map((r) => header.map((k) => `"${String((r as any)[k]).replace(/"/g,'""')}"`).join(","))
  );
  return lines.join("\n");
}

export default function Admin() {
  const [pin, setPin] = useState("");
  const [ok, setOk] = useState(false);
  const [rows, setRows] = useState<Lead[]>([]);

  const required = process.env.NEXT_PUBLIC_ADMIN_PIN || "1234";

  useEffect(() => {
    setRows(getLeads());
  }, []);

  const csv = useMemo(() => toCSV(rows), [rows]);

  if (!ok) {
    return (
      <main className="container" style={{ paddingBottom: 60, maxWidth: 560 }}>
        <section className="card" style={{ padding: 18 }}>
          <h1 className="h2">Dashboard commandes</h1>
          <p className="muted" style={{ marginTop: 10 }}>
            Entrez le PIN admin pour voir les commandes (stockées sur ce navigateur).
          </p>
          <input className="input" placeholder="PIN" value={pin} onChange={(e) => setPin(e.target.value)} />
          <button
            className="btn"
            style={{ marginTop: 12 }}
            onClick={() => setOk(pin === required)}
          >
            Entrer
          </button>
          <div className="muted" style={{ marginTop: 10, fontSize: 12 }}>
            Astuce : mettez NEXT_PUBLIC_ADMIN_PIN dans Vercel.
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="container" style={{ paddingBottom: 60 }}>
      <section className="card" style={{ padding: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <h1 className="h2">Commandes (Leads WhatsApp)</h1>
            <div className="muted">Total : {rows.length}</div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              className="btn btn-outline"
              onClick={() => {
                navigator.clipboard.writeText(csv);
                alert("CSV copié ✅");
              }}
            >
              Copier CSV
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "pyro_leads.csv";
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              Télécharger CSV
            </button>
            <button
              className="btn"
              onClick={() => {
                if (confirm("Supprimer toutes les commandes sur ce navigateur ?")) {
                  clearLeads();
                  setRows([]);
                }
              }}
            >
              Vider
            </button>
          </div>
        </div>

        <div style={{ overflowX: "auto", marginTop: 14 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Date","Nom","Téléphone","Ville","Adresse","Taille","Prix"].map((h) => (
                  <th key={h} style={{ textAlign: "left", borderBottom: "1px solid var(--border)", padding: "10px 8px", color: "var(--muted)", fontWeight: 700 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ borderBottom: "1px solid var(--border)", padding: "10px 8px" }}>{new Date(r.createdAt).toLocaleString()}</td>
                  <td style={{ borderBottom: "1px solid var(--border)", padding: "10px 8px" }}>{r.name}</td>
                  <td style={{ borderBottom: "1px solid var(--border)", padding: "10px 8px" }}>{r.phone}</td>
                  <td style={{ borderBottom: "1px solid var(--border)", padding: "10px 8px" }}>{r.city}</td>
                  <td style={{ borderBottom: "1px solid var(--border)", padding: "10px 8px" }}>{r.address}</td>
                  <td style={{ borderBottom: "1px solid var(--border)", padding: "10px 8px" }}>{r.size}</td>
                  <td style={{ borderBottom: "1px solid var(--border)", padding: "10px 8px", color: "var(--gold)", fontWeight: 900 }}>{r.priceMAD} DH</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="muted" style={{ padding: 12 }}>
                    Aucune commande enregistrée sur ce navigateur.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="muted" style={{ marginTop: 12, fontSize: 12 }}>
          Note : ce dashboard stocke les commandes localement (localStorage). Pour un dashboard serveur (multi-appareils),
          on peut brancher Google Sheets / Airtable / DB.
        </div>
      </section>
    </main>
  );
}
