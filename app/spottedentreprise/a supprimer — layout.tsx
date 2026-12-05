/*
  LAYOUT — Spotted Entreprise / EMPIRE BUSINESS
  S'applique à TOUTES les pages sous /spottedentreprise/ (22 articles + présentation).
  - Le logo est dans le layout GLOBAL (app/layout.tsx) : il apparaît sur chaque
    page du site (Kelsie, 5 déc. 05:07) — pas de doublon ici.
  - Fond de page : /empire-business-fond-site.png (image « page de fond de site »,
    fournie par Kelsie le 5 déc. 05:03, 1672x941).
  - Fond des héros des articles : /spotted-entreprise-fond.png (bannière EMPIRE
    BUSINESS 2172x724, fournie par Kelsie le 5 déc. 05:02 — remplace l'ancien fond
    loupe dorée, sauvegardé localement : ~/workspace/echoai-portfolio/
    spotted-entreprise-fond-old.png).
  Marque : EMPIRE BUSINESS (Kelsie, 5 déc. 05:00 — remplace EchoAi).
  Couleurs : noir / rouge vif #E8112D / argent — 100 % ces couleurs, site + FB + logo.
*/
import React from "react";

export default function SpottedEntrepriseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen"
      style={{
        backgroundImage: "url(/empire-business-fond-site.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="px-4 sm:px-6 py-6">{children}</div>
    </div>
  );
}
