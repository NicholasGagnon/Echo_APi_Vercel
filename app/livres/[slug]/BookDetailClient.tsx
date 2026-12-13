"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { Book } from "../../data/books";

type CurrencyCode = "EUR" | "CAD" | "USD";

const CURRENCIES: CurrencyCode[] = ["CAD", "USD", "EUR"];

const PRICES: Record<CurrencyCode, { amount: string; symbol: string }> = {
  CAD: { amount: "2.50", symbol: "CA$" },
  USD: { amount: "2.50", symbol: "US$" },
  EUR: { amount: "2.50", symbol: "€" },
};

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

export default function BookDetailClient({
  book,
  recommendedBooks,
  totalBooksCount,
}: {
  book: Book;
  recommendedBooks: Book[];
  totalBooksCount: number;
}) {
  const fr = book.langue === "fr";
  const [currency, setCurrency] = useState<CurrencyCode>(fr ? "CAD" : "USD");
  const [user, setUser] = useState<any>(null);
  const [isOwned, setIsOwned] = useState<boolean>(false);
  const [isPremium, setIsPremium] = useState<boolean>(false);
  const [isBuying, setIsBuying] = useState<boolean>(false);
  const [showReader, setShowReader] = useState<boolean>(false);

  const [showSignInModal, setShowSignInModal] = useState<boolean>(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [signInError, setSignInError] = useState<string | null>(null);
  const [signUpError, setSignUpError] = useState<string | null>(null);
  const [signUpSuccess, setSignUpSuccess] = useState<string | null>(null);

  const clearAuthInputs = () => {
    setAuthEmail("");
    setAuthPassword("");
    setSignInError(null);
    setSignUpError(null);
    setSignUpSuccess(null);
  };

  const triggerXEvent = (eventId: string, params: Record<string, any> = {}) => {
    if (typeof window !== "undefined" && (window as any).twq) {
      (window as any).twq("event", eventId, params);
    }
  };

  // Abonnement (Premium) : même vérification que le catalogue.
  // L'intégralité est associée à l'achat OU à l'abonnement.
  const verifierAbonnement = async (uid: string) => {
    try {
      const { data: pData } = await supabase
        .from("profiles")
        .select("user_tier")
        .eq("id", uid)
        .maybeSingle();
      if (pData?.user_tier && pData.user_tier !== "free" && pData.user_tier !== "connected_free") {
        setIsPremium(true);
        return;
      }
      const { data: cData } = await supabase
        .from("contenu_quotas")
        .select("tier")
        .eq("user_id", uid)
        .maybeSingle();
      if (cData?.tier && cData.tier !== "free" && cData.tier !== "connected_free") {
        setIsPremium(true);
        return;
      }
      const { data: wData } = await supabase
        .from("world_quotas")
        .select("tier")
        .eq("user_id", uid)
        .maybeSingle();
      if (wData?.tier && wData.tier !== "free" && wData.tier !== "connected_free") {
        setIsPremium(true);
        return;
      }
      setIsPremium(false);
    } catch {
      setIsPremium(false);
    }
  };

  const chargerAchat = async (uid: string) => {
    try {
      const { data } = await supabase
        .from("user_books")
        .select("book_id")
        .eq("user_id", uid)
        .eq("book_id", book.id)
        .maybeSingle();
      if (data) setIsOwned(true);
    } catch {}
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        chargerAchat(session.user.id);
        verifierAbonnement(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.user) {
        setUser(session.user);
        setShowSignInModal(false);
        setShowSignUpModal(false);
        clearAuthInputs();
        chargerAchat(session.user.id);
        verifierAbonnement(session.user.id);
      } else {
        setUser(null);
        setIsOwned(false);
        setIsPremium(false);
      }
    });

    triggerXEvent("tw-rhzsa-rih44", {
      content_name: book.titre,
      content_id: book.id,
    });

    return () => subscription.unsubscribe();
  }, [book.id, book.titre]);

  const handleGoogleConnect = async () => {
    const cleanOrigin = window.location.origin + window.location.pathname;
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: cleanOrigin, scopes: "openid profile email", queryParams: { prompt: "select_account" } },
    });
  };

  const handleMicrosoftConnect = async () => {
    const cleanOrigin = window.location.origin + window.location.pathname;
    await supabase.auth.signInWithOAuth({
      provider: "azure",
      options: { redirectTo: cleanOrigin, scopes: "openid profile email User.Read" },
    });
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignInError(null);
    if (!authEmail.trim() || !authPassword.trim()) {
      setSignInError(fr ? "Veuillez renseigner votre courriel et votre mot de passe." : "Please enter your email and password.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail.trim(),
      password: authPassword,
    });
    if (error) setSignInError(error.message);
    else {
      setShowSignInModal(false);
      clearAuthInputs();
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignUpError(null);
    if (!authEmail.trim() || !authPassword.trim()) {
      setSignUpError(fr ? "Veuillez renseigner un courriel et un mot de passe." : "Please enter an email and password.");
      return;
    }
    const cleanOrigin = window.location.origin + window.location.pathname;
    const { error } = await supabase.auth.signUp({
      email: authEmail.trim(),
      password: authPassword,
      options: { emailRedirectTo: cleanOrigin },
    });
    if (error) setSignUpError(error.message);
    else setSignUpSuccess(fr ? "Compte créé avec succès !" : "Account created successfully!");
  };

  const handleBuy = async () => {
    setShowReader(false);
    triggerXEvent("tw-rhzsa-rih5p", { content_name: book.titre });

    if (!user) {
      triggerXEvent("tw-rhzsa-rih5l", {});
      setShowSignInModal(true);
      return;
    }

    setIsBuying(true);
    try {
      const res = await fetch("/api/stripe/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          userEmail: user.email,
          currency: currency.toUpperCase(),
          bookId: book.id,
          bookTitle: book.titre,
        }),
      });
      const data = await res.json();
      if (data && typeof data.url === "string" && data.url.startsWith("https://")) {
        triggerXEvent("tw-rhzsa-rih5s", {
          content_name: book.titre,
          value: PRICES[currency].amount,
          currency: currency,
        });
        setTimeout(() => {
          window.location.href = data.url;
        }, 300);
      } else {
        setIsBuying(false);
        alert(fr ? "Erreur lors de la création de la session d'achat." : "Error creating checkout session.");
      }
    } catch {
      setIsBuying(false);
      alert(fr ? "Impossible de joindre le service de paiement." : "Unable to reach payment service.");
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = encodeURI(book.epubUrl);
    link.download = `${book.titre}.epub`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 font-sans antialiased selection:bg-cyan-500/20">
      {/* HEADER */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/95 backdrop-blur-md px-6 lg:px-12 py-4 sticky top-0 z-40 shadow-2xl">
        <div className="max-w-[1700px] mx-auto flex justify-between items-center gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-zinc-900 border border-zinc-700 hover:border-cyan-400 text-zinc-200 hover:text-white font-mono text-xs font-black transition-all shadow-md group"
            >
              <span className="text-base group-hover:scale-110 transition-transform">🏠</span>
              <span>{fr ? "Accueil" : "Home"}</span>
            </Link>

            <Link
              href="/"
              className="hidden md:flex items-center gap-2 font-mono font-bold text-xs text-zinc-400 hover:text-cyan-400 transition-colors"
            >
              <span>←</span>
              <span>{fr ? "Catalogue Librairie" : "Bookstore Catalog"}</span>
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 flex-wrap">
            <div className="flex border border-zinc-700 rounded-2xl overflow-hidden bg-zinc-900 text-xs font-mono font-bold shadow-sm">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-4 py-2 transition-colors cursor-pointer ${
                    currency === c ? "bg-cyan-400 text-zinc-950 shadow-inner font-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {c} ({PRICES[c].symbol})
                </button>
              ))}
            </div>

            {user ? (
              <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-2xl text-xs font-mono">
                <span className="text-zinc-300 font-bold">🟢 {user.email}</span>
                <button
                  onClick={() => supabase.auth.signOut()}
                  className="text-red-400 hover:text-red-300 font-bold ml-2 cursor-pointer"
                >
                  [ {fr ? "Déconnexion" : "Sign Out"} ]
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 font-mono text-xs">
                <button
                  onClick={() => {
                    triggerXEvent("tw-rhzsa-rih5l", {});
                    clearAuthInputs();
                    setShowSignInModal(true);
                  }}
                  className="px-5 py-2 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 font-bold transition-all cursor-pointer shadow-sm"
                >
                  {fr ? "Connexion" : "Sign In"}
                </button>
                <button
                  onClick={() => {
                    clearAuthInputs();
                    setShowSignUpModal(true);
                  }}
                  className="px-6 py-2 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-black transition-all cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.35)]"
                >
                  {fr ? "Créer un compte" : "Create Account"}
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main className="max-w-[1700px] mx-auto px-6 lg:px-12 py-8 lg:py-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* COLONNE GAUCHE : MAILLAGE INTERNE */}
          <aside className="lg:col-span-4 xl:col-span-3 bg-zinc-950/80 border border-zinc-800/80 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="border-b border-zinc-800/80 pb-3">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-black block">
                {fr ? "Recommandations" : "Recommendations"}
              </span>
              <h2 className="text-sm font-black uppercase text-zinc-100 mt-1">
                {fr ? "Autres livres de l'auteur" : "More books by the author"}
              </h2>
            </div>

            <div className="space-y-3">
              {recommendedBooks.map((autre) => (
                <Link
                  key={autre.id}
                  href={`/livres/${autre.slug}`}
                  className="group flex gap-4 items-center p-2.5 rounded-2xl bg-zinc-900/70 hover:bg-zinc-900 border border-zinc-800/80 hover:border-cyan-500/60 transition-all shadow-md"
                >
                  <div className="w-14 h-20 rounded-xl overflow-hidden shrink-0 bg-zinc-950 border border-zinc-800 shadow-md">
                    <img
                      src={encodeURI(autre.imageCouverture)}
                      alt={autre.titre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-mono uppercase text-cyan-400 block truncate font-black">
                      {autre.categorie}
                    </span>
                    <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors truncate mt-0.5">
                      {autre.titre}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-xs font-mono text-zinc-400 group-hover:text-cyan-400 font-semibold">
                        {fr ? "Voir la fiche" : "View page"}
                      </span>
                      <span className="text-xs text-zinc-500 group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/"
                className="w-full py-3 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-mono text-xs flex items-center justify-center transition-colors font-bold shadow-sm"
              >
                {fr ? `Tout le catalogue (${totalBooksCount}) →` : `Full catalog (${totalBooksCount}) →`}
              </Link>
            </div>
          </aside>

          {/* ZONE PRINCIPALE DU LIVRE */}
          <div className="lg:col-span-8 xl:col-span-9 grid grid-cols-1 md:grid-cols-12 gap-8 xl:gap-12 items-start">
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[360px] aspect-[2/3] rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.95)] border border-zinc-800 group">
                <img
                  src={encodeURI(book.imageCouverture)}
                  alt={`${book.titre} - ${book.auteur}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {book.badge && (
                  <div className="absolute top-4 left-4 bg-cyan-400 text-zinc-950 font-black font-mono text-xs uppercase px-3.5 py-1.5 rounded-full shadow-xl">
                    {book.badge}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs font-mono text-zinc-400 text-center font-bold">
                <span>📖 {book.pages} pages</span>
                <span>•</span>
                <span>⚡ {fr ? "Format universel .EPUB" : "Universal .EPUB format"}</span>
                <span>•</span>
                <span>🔓 {fr ? "Sans DRM" : "DRM-Free"}</span>
              </div>
            </div>

            <div className="md:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-mono font-black uppercase tracking-widest text-cyan-400 block mb-1">
                  {book.categorie}
                </span>
                <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                  {book.titre}
                </h1>
                <p className="text-xs font-mono text-zinc-400 mt-1">
                  {fr ? "Roman écrit par" : "Novel written by"} <strong className="text-zinc-200">{book.auteur}</strong>
                </p>
              </div>

              {/* ENCADRÉ D'ACHAT DIRECT */}
              <div className="p-6 rounded-3xl bg-zinc-900/90 border-2 border-cyan-500/40 shadow-[0_0_40px_rgba(6,182,212,0.18)] space-y-4">
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="text-xs font-mono uppercase text-zinc-400 block font-black tracking-wider">
                      {fr ? "Prix de l'ouvrage complet :" : "Complete eBook Price:"}
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-4xl md:text-5xl font-black text-white font-mono tracking-tight">
                        {PRICES[currency].amount} {PRICES[currency].symbol}
                      </span>
                      <span className="text-xs font-mono text-zinc-500 uppercase font-bold">({currency})</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-xl font-black">
                    ✓ {fr ? "Téléchargement permanent" : "Permanent download"}
                  </span>
                </div>

                {isOwned || isPremium ? (
                  <div className="space-y-3">
                    <button
                      onClick={() => setShowReader(true)}
                      className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black font-mono text-sm uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>📖</span>
                      <span>{fr ? "LIRE EN LIGNE (INTÉGRALITÉ)" : "READ ONLINE (FULL BOOK)"}</span>
                    </button>

                    {!isOwned && (
                    <button
                      onClick={handleBuy}
                      disabled={isBuying}
                      className="w-full py-3.5 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-black font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <span>🛒</span>
                      <span>
                        {isBuying
                          ? fr ? "PRÉPARATION DU PAIEMENT..." : "PREPARING CHECKOUT..."
                          : fr
                          ? `ACHETER POUR TÉLÉCHARGER (${PRICES[currency].amount} ${PRICES[currency].symbol})`
                          : `BUY TO DOWNLOAD (${PRICES[currency].amount} ${PRICES[currency].symbol})`}
                      </span>
                    </button>
                    )}

                    {isOwned && (
                    <button
                      onClick={handleDownload}
                      className="w-full py-3.5 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-emerald-400 border border-emerald-500/40 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>📥</span>
                      <span>{fr ? "TÉLÉCHARGER LE FICHIER .EPUB (ACHETÉ)" : "DOWNLOAD .EPUB FILE (OWNED)"}</span>
                    </button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={handleBuy}
                      disabled={isBuying}
                      className="w-full py-4.5 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-black font-mono text-sm md:text-base uppercase tracking-wider transition-all shadow-[0_0_30px_rgba(6,182,212,0.45)] hover:scale-[1.01] flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
                    >
                      <span className="text-lg">🛒</span>
                      <span>
                        {isBuying
                          ? fr ? "PRÉPARATION DU PAIEMENT..." : "PREPARING CHECKOUT..."
                          : fr
                          ? `ACHETER MAINTENANT (${PRICES[currency].amount} ${PRICES[currency].symbol})`
                          : `BUY NOW (${PRICES[currency].amount} ${PRICES[currency].symbol})`}
                      </span>
                    </button>

                    <button
                      onClick={() => setShowReader(true)}
                      className="w-full py-3.5 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-cyan-300 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border border-zinc-700 shadow-md"
                    >
                      <span>📖</span>
                      <span>{fr ? "LIRE UN EXTRAIT GRATUIT" : "READ FREE EXCERPT"}</span>
                    </button>
                  </div>
                )}

                <div className="text-[11px] text-center font-mono text-zinc-400 pt-0.5 space-y-0.5">
                  <p>
                    {fr
                      ? "Compatible liseuses Kobo, Kindle, iPhone, Android et liseuse web intégrée."
                      : "Compatible with Kobo, Kindle, iPhone, Android, and built-in web reader."}
                  </p>
                  <p className="text-zinc-500">
                    {fr ? "Paiement sécurisé crypté par Stripe." : "Encrypted secure checkout powered by Stripe."}
                  </p>
                </div>
              </div>

              {/* SYNOPSIS COMPLET */}
              <div className="pt-2 space-y-2">
                <h2 className="text-xs font-mono font-black text-zinc-400 uppercase tracking-widest">
                  Synopsis
                </h2>
                <div className="text-sm md:text-base text-zinc-300 leading-relaxed whitespace-pre-line space-y-4">
                  {book.description}
                </div>
              </div>

              {/* THÈMES & MOTS-CLÉS POUR LES MOTEURS IA */}
              <div className="pt-4 border-t border-zinc-800/80 space-y-2">
                <h3 className="text-xs font-mono font-black text-zinc-400 uppercase tracking-widest">
                  {fr ? "Thèmes & Ambiances" : "Themes & Atmosphere"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {book.themes.map((theme, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono px-3 py-1 rounded-xl bg-zinc-900 border border-zinc-800 text-cyan-300"
                    >
                      #{theme}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* MODALE CONNEXION */}
      {showSignInModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60] p-4 sm:p-6 backdrop-blur-md animate-in fade-in">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 max-w-xl w-full shadow-2xl text-zinc-100 relative space-y-6">
            <button
              type="button"
              onClick={() => setShowSignInModal(false)}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white text-lg p-2 cursor-pointer"
            >
              ✕
            </button>
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-2xl font-black uppercase tracking-tight text-white">
                {fr ? "Connexion requise" : "Sign In Required"}
              </h2>
              <p className="text-sm text-zinc-400 font-sans mt-1">
                {fr
                  ? "Connectez-vous pour finaliser votre commande et accéder à votre fichier."
                  : "Sign in to complete your order and access your file."}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleGoogleConnect}
                className="flex items-center justify-center gap-3 px-4 py-3.5 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 cursor-pointer transition-colors shadow-sm"
              >
                <GoogleLogo />
                <span className="text-white text-xs font-bold uppercase tracking-wider font-mono">GOOGLE</span>
              </button>
              <button
                type="button"
                onClick={handleMicrosoftConnect}
                className="flex items-center justify-center gap-3 px-4 py-3.5 bg-zinc-900 border border-zinc-800 rounded-2xl hover:bg-zinc-800 cursor-pointer transition-colors shadow-sm"
              >
                <MicrosoftLogo />
                <span className="text-white text-xs font-bold uppercase tracking-wider font-mono">MICROSOFT</span>
              </button>
            </div>
            {signInError && (
              <div className="bg-red-950/60 border border-red-500/60 rounded-2xl p-4 text-xs text-red-300 font-mono">
                ⚠️ {signInError}
              </div>
            )}
            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <input
                type="email"
                placeholder="nom@exemple.com"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
              />
              <input
                type="password"
                placeholder="••••••••••••"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
              />
              <button
                type="submit"
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-black py-4 rounded-2xl text-sm uppercase tracking-wider font-mono transition-all cursor-pointer"
              >
                {fr ? "Se connecter et continuer" : "Sign In & Continue"}
              </button>
            </form>
            <p className="text-center text-zinc-400 text-xs pt-2">
              {fr ? "Pas encore de compte ? " : "Don't have an account? "}
              <button
                type="button"
                onClick={() => {
                  setShowSignInModal(false);
                  clearAuthInputs();
                  setShowSignUpModal(true);
                }}
                className="text-cyan-400 underline font-bold cursor-pointer"
              >
                {fr ? "Créer un compte" : "Create account"}
              </button>
            </p>
          </div>
        </div>
      )}

      {/* MODALE CRÉATION DE COMPTE */}
      {showSignUpModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60] p-4 sm:p-6 backdrop-blur-md animate-in fade-in">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 max-w-xl w-full shadow-2xl text-zinc-100 relative space-y-6">
            <button
              type="button"
              onClick={() => setShowSignUpModal(false)}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white text-lg p-2 cursor-pointer"
            >
              ✕
            </button>
            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-2xl font-black uppercase tracking-tight text-white">
                {fr ? "Créer mon compte" : "Create Account"}
              </h2>
            </div>
            {signUpError && (
              <div className="bg-red-950/60 border border-red-500/60 rounded-2xl p-4 text-xs text-red-300 font-mono">
                ⚠️ {signUpError}
              </div>
            )}
            {signUpSuccess && (
              <div className="bg-emerald-950/60 border border-emerald-500/60 rounded-2xl p-4 text-xs text-emerald-300 font-mono">
                ✓ {signUpSuccess}
              </div>
            )}
            <form onSubmit={handleEmailSignUp} className="space-y-4">
              <input
                type="email"
                placeholder="nom@exemple.com"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
              />
              <input
                type="password"
                placeholder="••••••••••••"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
              />
              <button
                type="submit"
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-black py-4 rounded-2xl text-sm uppercase tracking-wider font-mono transition-all cursor-pointer"
              >
                {fr ? "Créer mon compte" : "Create My Account"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* LISEUSE EPUB */}
      {showReader && (
        <SimpleReaderModal
          epubUrl={book.epubUrl}
          titre={book.titre}
          isFullVersion={isOwned || isPremium}
          fr={fr}
          onClose={() => setShowReader(false)}
          onBuy={handleBuy}
          prix={`${PRICES[currency].amount} ${PRICES[currency].symbol}`}
        />
      )}
    </div>
  );
}

function SimpleReaderModal({
  epubUrl,
  titre,
  isFullVersion = false,
  fr,
  onClose,
  onBuy,
  prix,
}: {
  epubUrl: string;
  titre: string;
  isFullVersion?: boolean;
  fr: boolean;
  onClose: () => void;
  onBuy: () => void;
  prix: string;
}) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const renditionRef = useRef<any>(null);
  const [pages, setPages] = useState<number>(0);
  const [limit, setLimit] = useState<boolean>(false);
  const [erreurChargement, setErreurChargement] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const ePub = (await import("epubjs")).default;
        const res = await fetch(encodeURI(epubUrl));
        if (!res.ok) {
          if (isMounted) setErreurChargement(true);
          return;
        }
        const buffer = await res.arrayBuffer();
        if (!isMounted || !viewerRef.current) return;

        const book = ePub(buffer);
        const rendition = book.renderTo(viewerRef.current, {
          width: "100%",
          height: "100%",
          flow: "paginated",
        });
        renditionRef.current = rendition;

        rendition.themes.override("color", "#2c2222");
        rendition.themes.override("background", "#f4ecd8");
        rendition.themes.fontSize("18px");

        await rendition.display();
      } catch {
        if (isMounted) setErreurChargement(true);
      }
    })();

    return () => {
      isMounted = false;
      try {
        renditionRef.current?.destroy();
      } catch {}
    };
  }, [epubUrl]);

  const next = () => {
    if (!isFullVersion && pages >= 15) {
      setLimit(true);
      return;
    }
    renditionRef.current?.next();
    setPages((p) => p + 1);
  };

  const prev = () => {
    if (pages > 0) {
      renditionRef.current?.prev();
      setPages((p) => p - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-3xl h-[85vh] bg-[#f4ecd8] text-[#2c2222] rounded-3xl overflow-hidden flex flex-col relative shadow-2xl">
        <div className="px-6 py-3 border-b border-[#e2d5b8] flex justify-between items-center text-xs font-mono font-bold">
          <div className="flex items-center gap-2">
            <span>
              {isFullVersion ? (fr ? "LECTURE INTÉGRALE :" : "FULL READING:") : fr ? "EXTRAIT :" : "EXCERPT:"} {titre}
            </span>
          </div>
          <button onClick={onClose} className="text-sm cursor-pointer hover:opacity-60">
            ✕ {fr ? "Fermer" : "Close"}
          </button>
        </div>

        <div className="flex-1 relative p-4">
          <div ref={viewerRef} className="w-full h-full" />
          {erreurChargement && (
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
              <p className="text-sm font-mono">
                {fr
                  ? "Le fichier du livre est introuvable pour le moment. Réessayez plus tard ou téléchargez l'EPUB."
                  : "The book file could not be found right now. Please try again later or download the EPUB."}
              </p>
            </div>
          )}
          {limit && !isFullVersion && (
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6 text-center text-white z-10">
              <div className="max-w-md space-y-4">
                <h3 className="text-base font-bold font-mono text-cyan-400 uppercase">
                  {fr ? "Fin de l'échantillon gratuit" : "End of free sample"}
                </h3>
                <p className="text-xs text-zinc-300">
                  {fr
                    ? "Débloquez le livre complet pour poursuivre votre lecture jusqu'au dénouement."
                    : "Unlock the full book to continue reading to the end."}
                </p>
                <button
                  onClick={onBuy}
                  className="w-full py-3.5 rounded-xl bg-cyan-400 text-zinc-950 font-black font-mono text-xs uppercase cursor-pointer hover:bg-cyan-300 shadow-lg"
                >
                  {fr ? `Acheter le roman (${prix})` : `Buy the novel (${prix})`}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-3 border-t border-[#e2d5b8] flex justify-between items-center text-xs font-mono">
          <button onClick={prev} className="px-3 py-1 rounded border border-zinc-400 cursor-pointer hover:bg-black/5">
            ← {fr ? "Précédent" : "Previous"}
          </button>
          <span>{isFullVersion ? `Page : ${pages + 1}` : `Page ${pages + 1} / 16`}</span>
          <button onClick={next} className="px-3 py-1 rounded border border-zinc-400 cursor-pointer hover:bg-black/5">
            {fr ? "Suivant" : "Next"} →
          </button>
        </div>
      </div>
    </div>
  );
}