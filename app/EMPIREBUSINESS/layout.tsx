/*
  LAYOUT — EMPIRE BUSINESS / EMPIRE BUSINESS
  S'applique à TOUTES les pages sous /empirebusiness/ (22 articles + présentation).
  - En-tête EMPIRE BUSINESS dans CE layout (Kelsie, 5 déc. 05:07) : il apparaît
    sur les 23 pages de la section seulement. Retiré du layout GLOBAL le
    5 déc. 07:21 (Kelsie : pas sur la page d'auteur / Librairie).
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
      {/* En-tête EMPIRE BUSINESS — pages de la section seulement */}
      <header className="bg-white border-b-2 border-[#E8112D] px-4 sm:px-6 py-3 flex items-center gap-3">
        <img
          src="/empire-business-logo-crown.png"
          alt="EMPIRE BUSINESS logo"
          width={1536}
          height={1024}
          className="h-12 w-auto object-contain"
        />
        <span className="text-xl font-extrabold tracking-wide text-slate-950">
          EMPIRE <span className="text-[#E8112D]">BUSINESS</span>
        </span>
      </header>
      <div className="px-4 sm:px-6 py-6">{children}</div>
    </div>
  );
}
