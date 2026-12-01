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
  Correctif v3 : l'emplacement démarre replié (0 px de hauteur) tant que
  Google n'a pas confirmé data-ad-status="filled", ce qui élimine les
  gros espaces noirs vides tant que le site est « En préparation ».
*/
export default function AdSlot({ slot }: { slot: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);

  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* AdSense pas encore approuvé : rien ne s'affiche, pas d'erreur. */
    }

    const el = ref.current;
    const ins = el?.querySelector("ins.adsbygoogle");
    if (!el || !ins) return;

    const applyStatus = () => {
      const status = ins.getAttribute("data-ad-status");
      if (status === "filled") {
        setFilled(true);
      } else if (status === "unfilled") {
        setFilled(false);
      }
    };

    applyStatus();

    const observer = new MutationObserver(applyStatus);
    observer.observe(ins, {
      attributes: true,
      attributeFilter: ["data-ad-status"],
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={filled ? "my-8" : "h-0 overflow-hidden m-0 p-0"}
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
