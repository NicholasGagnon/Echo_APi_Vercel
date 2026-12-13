"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "../lib/supabase";

// Pop-up SUPER PROMO (demande de Kelsie, 12 déc. 2026) :
// visiteurs non connectés seulement, catalogue + pages de livres,
// une seule fois par visite, après quelques secondes.
// La connexion se fait DANS le pop-up : la personne reste sur la
// même page, sans pop-up, prête à acheter.
// Logos repris exactement de LibrairieClient (site)
const MicrosoftLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 23 23" fill="none">
    <path d="M0 0H11V11H0V0Z" fill="#F25022" />
    <path d="M12 0H23V11H12V0Z" fill="#7FBA00" />
    <path d="M0 12H11V23H0V12Z" fill="#00A4EF" />
    <path d="M12 12H23V23H12V12Z" fill="#FFB900" />
  </svg>
);

const GoogleLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 2.18 2.18 4.94l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
  </svg>
);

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

  const handleMicrosoft = async () => {
    const cleanOrigin = window.location.origin + window.location.pathname;
    await supabase.auth.signInWithOAuth({
      provider: "azure",
      options: { redirectTo: cleanOrigin, scopes: "openid profile email User.Read" },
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

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleGoogle}
            className="flex items-center justify-center gap-3 px-4 py-3.5 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 cursor-pointer transition-colors shadow-sm"
          >
            <GoogleLogo />
            <span className="text-white text-xs font-bold uppercase tracking-wider font-mono">GOOGLE</span>
          </button>
          <button
            type="button"
            onClick={handleMicrosoft}
            className="flex items-center justify-center gap-3 px-4 py-3.5 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 cursor-pointer transition-colors shadow-sm"
          >
            <MicrosoftLogo />
            <span className="text-white text-xs font-bold uppercase tracking-wider font-mono">MICROSOFT</span>
          </button>
        </div>

        <div className="relative flex py-1 items-center mt-4">
          <div className="flex-grow border-t border-zinc-800"></div>
          <span className="flex-shrink mx-4 text-xs font-mono text-zinc-500 uppercase">ou par courriel</span>
          <div className="flex-grow border-t border-zinc-800"></div>
        </div>

        <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-3">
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
