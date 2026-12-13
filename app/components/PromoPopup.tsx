"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "../lib/supabase";

// Pop-up SUPER PROMO (demande de Kelsie, 12 déc. 2026) :
// visiteurs non connectés seulement, catalogue + pages de livres,
// une seule fois par visite, après quelques secondes.
// La connexion se fait DANS le pop-up : la personne reste sur la
// même page, sans pop-up, prête à acheter.
// Images de pub par livre (dossier "image promo" de la boîte,
// déposées dans public/promo/). Défaut : L'enfant intouchable.
const IMAGES_PROMO: Record<string, string> = {
  "enfant-intouchable": "/promo/pub_intouchable_chatgpt.jpg",
  "guerrier-du-silence": "/promo/pub_guerrier_chatgpt.jpg",
  "la-cite-dalcatraz": "/promo/pub_alcatraz_chatgpt.jpg",
  "lenfant-enterre-vivant": "/promo/pub_enterre_chatgpt.jpg",
  "the-untouchable-child": "/promo/pub_untouchable_en_chatgpt.jpg",
  "les-enfants-rois": "/promo/pub_enfants_rois_chatgpt.jpg",
};

export default function PromoPopup() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"connexion" | "inscription">("connexion");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [enCours, setEnCours] = useState(false);

  useEffect(() => {
    if (pathname !== "/" && !pathname.startsWith("/livres/")) return;
    if (sessionStorage.getItem("promo-popup-seen")) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (cancelled || session) return;
      timer = setTimeout(() => {
        if (!cancelled) setVisible(true);
      }, 3500);
    });

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [pathname]);

  const fermer = () => {
    sessionStorage.setItem("promo-popup-seen", "1");
    setVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErreur(null);
    setMessage(null);
    if (!email.trim() || !password.trim()) {
      setErreur("Veuillez entrer votre courriel et votre mot de passe.");
      return;
    }
    setEnCours(true);
    try {
      if (mode === "connexion") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setErreur(error.message);
        } else {
          fermer();
        }
      } else {
        const cleanOrigin = window.location.origin + window.location.pathname;
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: cleanOrigin },
        });
        if (error) {
          if (error.message.includes("already") || error.message.includes("registered")) {
            setErreur("Un compte avec ce courriel existe déjà. Connectez-vous.");
            setMode("connexion");
          } else {
            setErreur(error.message);
          }
        } else if (data?.session) {
          fermer();
        } else {
          setMessage(
            "Compte créé ! Vérifiez votre courriel pour confirmer, puis connectez-vous."
          );
          setMode("connexion");
        }
      }
    } finally {
      setEnCours(false);
    }
  };

  const handleGoogle = async () => {
    const cleanOrigin = window.location.origin + window.location.pathname;
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: cleanOrigin,
        scopes: "openid profile email",
        queryParams: { prompt: "select_account" },
      },
    });
  };

  if (!visible) return null;

  const slug = pathname.startsWith("/livres/")
    ? pathname.replace("/livres/", "").split("/")[0]
    : "";
  const imagePromo =
    IMAGES_PROMO[slug] || "/promo/pub_intouchable_chatgpt.jpg";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={fermer}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-cyan-400/40 bg-zinc-950 text-white shadow-[0_0_60px_rgba(0,212,255,0.25)] p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={fermer}
          aria-label="Fermer"
          className="absolute right-4 top-4 text-zinc-400 hover:text-white text-xl leading-none"
        >
          ✕
        </button>

        <div className="inline-block rounded-full bg-cyan-400 px-3 py-1 text-xs font-black tracking-widest text-black">
          SUPER PROMO
        </div>

        <h2 className="mt-4 text-3xl font-black tracking-tight">
          CONNECTEZ-VOUS
        </h2>
        {/* Image de pub (comparatif de prix), demande de Kelsie */}
        <img
          src={imagePromo}
          alt="Même livre, même qualité : 14,99 $ sur Kobo, 2,50 $ directement chez l'auteur"
          className="mt-5 mx-auto w-auto max-h-[48vh] rounded-2xl"
        />

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Courriel"
            autoComplete="email"
            className="w-full rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3 text-white placeholder-zinc-500 outline-none focus:border-cyan-400"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mot de passe"
            autoComplete={mode === "connexion" ? "current-password" : "new-password"}
            className="w-full rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3 text-white placeholder-zinc-500 outline-none focus:border-cyan-400"
          />

          {erreur && <p className="text-sm text-red-400">{erreur}</p>}
          {message && <p className="text-sm text-cyan-300">{message}</p>}

          <button
            type="submit"
            disabled={enCours}
            className="rounded-full bg-cyan-400 px-6 py-3 font-black text-black hover:bg-cyan-300 transition-colors disabled:opacity-60"
          >
            {enCours
              ? "Un instant..."
              : mode === "connexion"
                ? "Se connecter et acheter à 2,50 $"
                : "Créer mon compte et acheter à 2,50 $"}
          </button>

          <button
            type="button"
            onClick={handleGoogle}
            className="rounded-full border border-zinc-700 px-6 py-3 font-bold text-white hover:border-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Continuer avec Google
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-sm">
          <button
            onClick={() => {
              setMode(mode === "connexion" ? "inscription" : "connexion");
              setErreur(null);
              setMessage(null);
            }}
            className="text-cyan-300 hover:text-cyan-200 font-bold"
          >
            {mode === "connexion"
              ? "Pas de compte ? Créez-en un"
              : "Déjà un compte ? Connectez-vous"}
          </button>
          <button onClick={fermer} className="text-zinc-500 hover:text-zinc-300">
            Plus tard
          </button>
        </div>
      </div>
    </div>
  );
}
