"use client";

import { useEffect, useRef, useState } from "react";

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
  Problème corrigé le 1er déc. 2026 : tant que Google n'a pas approuvé
  le site (« En préparation »), aucune pub ne se charge, mais le format
  auto réservait quand même ~300-400 px de vide noir entre les sections.
  Maintenant l'emplacement se replie tout seul (display:none) si aucune
  pub ne s'est chargée après 2,5 s, et il réapparaît dès qu'une pub
  arrive (iframe injectée par AdSense).
*/
export default function AdSlot({ slot }: { slot: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* AdSense pas encore approuvé : rien ne s'affiche, pas d'erreur. */
    }
    const el = ref.current;
    if (!el) return;
    // Dès qu'une pub se charge (iframe injectée), on affiche l'emplacement.
    const observer = new MutationObserver(() => {
      if (el.querySelector("iframe")) setVisible(true);
    });
    observer.observe(el, { childList: true, subtree: true });
    // Si rien ne s'est chargé après 2,5 s, on replie l'emplacement.
    const timer = setTimeout(() => {
      if (!el.querySelector("iframe")) setVisible(false);
    }, 2500);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="my-8"
      style={{ display: visible ? "block" : "none" }}
    >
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
