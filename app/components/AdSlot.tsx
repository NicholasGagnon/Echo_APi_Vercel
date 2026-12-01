"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/*
  AdSlot — Spotted Entreprise (pour Gemini)
  Composant pub AdSense réutilisable.
  Usage : <AdSlot slot="6937883678" /> (Pub #1, après l'intro)
          <AdSlot slot="3803298921" /> (Pub #2, au milieu de l'article)
  Blocs créés le 1er déc. 2026 dans AdSense (pub-7747385867073475) :
  « Spotted Pub 1 » = 6937883678, « Spotted Pub 2 » = 3803298921.
  Le script AdSense global est déjà dans app/layout.tsx.
  Tant que Google n'a pas approuvé le site (« En préparation »),
  l'emplacement reste vide : aucune pub ne s'affiche, aucune erreur.
*/
export default function AdSlot({ slot }: { slot: string }) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* AdSense pas encore approuvé : rien ne s'affiche, pas d'erreur. */
    }
  }, []);

  return (
    <div className="my-8">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-7747385867073475"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
