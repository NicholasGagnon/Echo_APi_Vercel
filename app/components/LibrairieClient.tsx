"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { supabase } from "../lib/supabase";
import { Book } from "../data/books";

type Lang = "fr" | "en";
type ThemeMode = "dark" | "light";
type ReaderTheme = "sepia" | "light" | "dark";
type CurrencyCode = "CAD" | "USD" | "EUR";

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

const StripeBadge = () => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs font-mono text-zinc-300">
    <span className="w-2 h-2 rounded-full bg-emerald-400" />
    <span>Paiements sécurisés par <strong>Stripe</strong></span>
  </div>
);

const CURRENCIES: CurrencyCode[] = ["CAD", "USD", "EUR"];

const PRICES: Record<CurrencyCode, { amount: string; symbol: string; cents: number; bookAmount: string }> = {
  CAD: { amount: "3.99", symbol: "CA$", cents: 399, bookAmount: "2.50" },
  USD: { amount: "3.99", symbol: "US$", cents: 399, bookAmount: "2.50" },
  EUR: { amount: "3.99", symbol: "€", cents: 399, bookAmount: "2.50" },
};

export default function LibrairieClient({ books }: { books: Book[] }) {
  const [lang, setLang] = useState<Lang>("fr");
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [currency, setCurrency] = useState<CurrencyCode>("EUR");
  const [user, setUser] = useState<any>(null);
  const [userTier, setUserTier] = useState<string>("free");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Livres achetés définitivement par l'utilisateur (user_books)
  const [ownedBookIds, setOwnedBookIds] = useState<string[]>([]);
  const [isBuyingBook, setIsBuyingBook] = useState<boolean>(false);

  const [readingBook, setReadingBook] = useState<Book | null>(null);
  const [isExcerptMode, setIsExcerptMode] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>("");

  // Modales et formulaires d'authentification (Connexion / Inscription)
  const [showSignInModal, setShowSignInModal] = useState<boolean>(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [signInError, setSignInError] = useState<string | null>(null);
  const [signInSuccess, setSignInSuccess] = useState<string | null>(null);
  const [signUpError, setSignUpError] = useState<string | null>(null);
  const [signUpSuccess, setSignUpSuccess] = useState<string | null>(null);

  const [resendCountdown, setResendCountdown] = useState<number>(0);
  const [resendEmail, setResendEmail] = useState<string>("");

  const [showContactModal, setShowContactModal] = useState<boolean>(false);
  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState<boolean>(false);

  const searchParams = useSearchParams();
  const fr = lang === "fr";
  const isDark = theme === "dark";

  // ── FONCTIONS D'ÉVÉNEMENTS X ADS ──
  const triggerLoginClickEvent = () => {
    if (typeof window !== "undefined" && (window as any).twq) {
      (window as any).twq("event", "tw-rhzsa-rih5l", {});
    }
  };

  const triggerPurchaseButtonClickEvent = (title?: string, value?: string) => {
    if (typeof window !== "undefined" && (window as any).twq) {
      (window as any).twq("event", "tw-rhzsa-rih5p", {
        content_name: title || "Abonnement Illimite",
        value: value || PRICES[currency].amount,
        currency: currency,
      });
    }
  };

  const triggerCheckoutStartedEvent = (planOrBook: string, value: string) => {
    if (typeof window !== "undefined" && (window as any).twq) {
      (window as any).twq("event", "tw-rhzsa-rih5s", {
        content_name: planOrBook,
        value: value,
        currency: currency,
      });
    }
  };

  // Défilement automatique d'accueil léger
  useEffect(() => {
    const timer = setTimeout(() => {
      if (window.scrollY < 20) {
        window.scrollBy({ top: 140, behavior: "smooth" });
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const triggerBookDetailEvent = (book: Book) => {
    if (typeof window !== "undefined" && (window as any).twq) {
      (window as any).twq("event", "tw-rhzsa-rih44", {
        content_name: book.titre,
        content_id: book.id,
      });
    }
  };

  // ── SUIVI X ADS : OUVERTURE DE LA FICHE DÉTAIL D'UN LIVRE ──
  useEffect(() => {
    if (selectedBook) {
      triggerBookDetailEvent(selectedBook);
    }
  }, [selectedBook]);

  const handleChangerLangue = (nouvelleLangue: Lang) => {
    setLang(nouvelleLangue);
    setSearchQuery("");
  };

  const clearAuthInputs = () => {
    setAuthEmail("");
    setAuthPassword("");
    setSignInError(null);
    setSignInSuccess(null);
    setSignUpError(null);
    setSignUpSuccess(null);
  };

  const chargerLivresAchetes = async (uid: string) => {
    try {
      const { data, error } = await supabase
        .from("user_books")
        .select("book_id")
        .eq("user_id", uid);
      if (data && !error) {
        setOwnedBookIds(data.map((r: any) => r.book_id));
      }
    } catch {
      setOwnedBookIds([]);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        verifierStatutUser(session.user.id);
        chargerLivresAchetes(session.user.id);
      } else {
        setUser(null);
        setUserTier("free");
        setOwnedBookIds([]);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.user) {
        setUser(session.user);
        setShowSignInModal(false);
        setShowSignUpModal(false);
        clearAuthInputs();
        verifierStatutUser(session.user.id);
        chargerLivresAchetes(session.user.id);
      } else {
        setUser(null);
        setUserTier("free");
        setOwnedBookIds([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Détection des retours de Stripe
  useEffect(() => {
    if (searchParams.get("premium") === "success" && user) {
      const timer = setTimeout(() => {
        verifierStatutUser(user.id);
      }, 1500);
      return () => clearTimeout(timer);
    }
    if (searchParams.get("book_purchase") === "success" && user) {
      const timer = setTimeout(() => {
        chargerLivresAchetes(user.id);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [searchParams, user]);

  const verifierStatutUser = async (uid: string) => {
    try {
      const { data: pData } = await supabase
        .from("profiles")
        .select("user_tier")
        .eq("id", uid)
        .maybeSingle();

      if (pData?.user_tier && pData.user_tier !== "free" && pData.user_tier !== "connected_free") {
        setUserTier(pData.user_tier);
        return;
      }

      const { data: cData } = await supabase
        .from("contenu_quotas")
        .select("tier")
        .eq("user_id", uid)
        .maybeSingle();

      if (cData?.tier && cData.tier !== "free" && cData.tier !== "connected_free") {
        setUserTier(cData.tier);
        return;
      }

      const { data: wData } = await supabase
        .from("world_quotas")
        .select("tier")
        .eq("user_id", uid)
        .maybeSingle();

      if (wData?.tier && wData.tier !== "free" && wData.tier !== "connected_free") {
        setUserTier(wData.tier);
        return;
      }

      setUserTier("free");
    } catch {
      setUserTier("free");
    }
  };

  const isPaidTier = userTier && userTier !== "free" && userTier !== "connected_free";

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

  // Connexion par courriel & mot de passe
  const handleEmailSignIn = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSignInError(null);
    setSignInSuccess(null);
    if (!authEmail.trim() || !authPassword.trim()) {
      setSignInError(fr ? "Veuillez entrer vos identifiants." : "Please enter your credentials.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail.trim(),
      password: authPassword,
    });
    if (error) {
      setSignInError(error.message);
    } else {
      setShowSignInModal(false);
      clearAuthInputs();
    }
  };

  const startResendCountdown = () => {
    setResendCountdown(120);
    const interval = setInterval(() => {
      setResendCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Création de compte (Sign Up)
  const handleEmailSignUp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSignUpError(null);
    setSignUpSuccess(null);
    if (!authEmail.trim() || !authPassword.trim()) {
      setSignUpError(fr ? "Veuillez entrer un courriel et un mot de passe." : "Please enter an email and password.");
      return;
    }
    const trimmedEmail = authEmail.trim();
    const cleanOrigin = window.location.origin + window.location.pathname;
    const { data, error } = await supabase.auth.signUp({
      email: trimmedEmail,
      password: authPassword,
      options: { emailRedirectTo: cleanOrigin },
    });

    if (error) {
      if (error.message.includes("rate") || (error as any).status === 429) {
        setSignUpError(fr ? "Trop de tentatives. Veuillez patienter." : "Too many attempts. Please wait.");
      } else if (error.message.includes("already") || error.message.includes("registered")) {
        setSignUpError(fr ? "Un compte avec ce courriel existe déjà. Connectez-vous." : "An account with this email already exists. Sign in instead.");
      } else {
        setSignUpError(error.message);
      }
    } else {
      if (data?.session) {
        setUser(data.session.user);
        setShowSignUpModal(false);
        clearAuthInputs();
      } else {
        setResendEmail(trimmedEmail);
        setSignUpSuccess(
          fr
            ? "Compte créé ! Vous êtes maintenant inscrit sur EchoBooks."
            : "Account created! You are now registered on EchoBooks."
        );
        startResendCountdown();
      }
    }
  };

  const handleResendEmail = async () => {
    if (resendCountdown > 0 || !resendEmail) return;
    setSignUpError(null);
    const cleanOrigin = window.location.origin + window.location.pathname;
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: resendEmail,
      options: { emailRedirectTo: cleanOrigin },
    });
    if (error) {
      setSignUpError(error.message);
    } else {
      setSignUpSuccess(
        fr
          ? "Lien envoyé. Pensez à vérifier votre dossier de courriels indésirables."
          : "Link sent. Please check your spam folder."
      );
      startResendCountdown();
    }
  };

  const handleForgotPassword = async () => {
    setSignInError(null);
    setSignInSuccess(null);
    if (!authEmail.trim()) {
      setSignInError(fr ? "Veuillez entrer votre courriel d'abord." : "Please enter your email address first.");
      return;
    }
    const cleanOrigin = window.location.origin + window.location.pathname;
    const { error } = await supabase.auth.resetPasswordForEmail(authEmail.trim(), {
      redirectTo: cleanOrigin,
    });
    if (error) {
      setSignInError(error.message);
    } else {
      setSignInSuccess(
        fr
          ? "Lien de réinitialisation envoyé ! Pensez à vérifier vos indésirables."
          : "Reset link sent! Please check your spam folder."
      );
    }
  };

  // Abonnement global illimité
  const handleStripeCheckout = async () => {
    if (!user) {
      triggerLoginClickEvent();
      setShowPremiumModal(false);
      setShowSignInModal(true);
      return;
    }

    setIsCheckoutLoading(true);
    try {
      const res = await fetch("/api/stripe/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: "world_advantage",
          currency: currency.toUpperCase(),
          userId: user.id,
          userEmail: user.email,
        }),
      });
      const data = await res.json();
      if (data && typeof data.url === "string" && data.url.startsWith("https://")) {
        triggerCheckoutStartedEvent("Abonnement Illimite", PRICES[currency].amount);
        setTimeout(() => {
          window.location.href = data.url;
        }, 300);
      } else {
        setIsCheckoutLoading(false);
        alert(fr ? "Erreur de redirection vers la caisse." : "Checkout redirection error.");
      }
    } catch {
      setIsCheckoutLoading(false);
      alert(fr ? "Impossible d'initier le paiement." : "Unable to initiate payment.");
    }
  };

  // ── ACHAT DIRECT SANS FENÊTRE INTERMÉDIAIRE ──
  const handleDirectBookPurchase = async (book: Book) => {
    triggerPurchaseButtonClickEvent(book.titre, PRICES[currency].bookAmount);

    if (!user) {
      triggerLoginClickEvent();
      setShowSignInModal(true);
      return;
    }

    setIsBuyingBook(true);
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
        triggerCheckoutStartedEvent(book.titre, PRICES[currency].bookAmount);
        setTimeout(() => {
          window.location.href = data.url;
        }, 300);
      } else {
        setIsBuyingBook(false);
        alert(fr ? "Erreur lors de la création de la session d'achat." : "Error creating purchase session.");
      }
    } catch {
      setIsBuyingBook(false);
      alert(fr ? "Impossible d'initier l'achat du livre." : "Unable to initiate book purchase.");
    }
  };

  const handleDownloadFile = (book: Book) => {
    const link = document.createElement("a");
    link.href = encodeURI(book.epubUrl);
    link.download = `${book.titre}.epub`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToCatalog = () => {
    document.getElementById("catalogue-livres")?.scrollIntoView({ behavior: "smooth" });
  };

  // Filtrage complet (titre, auteur, catégorie, synopsis ET thèmes SEO) sans masquer les pages suivantes à Google
  const livresFiltres = books.filter((b) => {
    if (b.langue !== lang) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const tMatch = b.titre.toLowerCase().includes(q);
    const aMatch = b.auteur.toLowerCase().includes(q);
    const cMatch = b.categorie.toLowerCase().includes(q);
    const dMatch = b.description.toLowerCase().includes(q);
    const thMatch = b.themes.some((t) => t.toLowerCase().includes(q));
    return tMatch || aMatch || cMatch || dMatch || thMatch;
  });

  return (
    <div
      className={`min-h-screen font-sans selection:bg-cyan-500/20 antialiased transition-colors duration-300 ${
        isDark ? "bg-[#050505] text-[#e8e8e8]" : "bg-zinc-50 text-zinc-900"
      }`}
    >
      {/* ── HEADER BLANC ── */}
      <section className="bg-white text-zinc-900 relative z-30">
        <header className="border-b border-zinc-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative flex-wrap gap-4">

            <div className="flex items-center gap-2">
              <Link href="/" className="text-base font-mono font-black tracking-widest text-zinc-900 uppercase hover:text-cyan-600 transition-colors">
                ECHOBOOKS
              </Link>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono relative flex-wrap">
              {/* BOUTON CONTACT */}
              <button
                onClick={() => setShowContactModal(true)}
                className="px-3.5 py-2 rounded-xl border border-zinc-300 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold transition-all cursor-pointer flex items-center gap-2"
              >
                <span>✉️</span>
                <span>{fr ? "Contact" : "Contact"}</span>
              </button>

              {/* TOGGLE DARK / LIGHT */}
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className="px-3.5 py-2 rounded-xl border border-zinc-300 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{isDark ? "☀️" : "🌙"}</span>
                <span className="text-xs uppercase font-bold">{isDark ? (fr ? "Clair" : "Light") : (fr ? "Sombre" : "Dark")}</span>
              </button>

              {/* SÉLECTEUR DE DEVISES */}
              <div className="flex border border-zinc-300 rounded-xl overflow-hidden font-mono text-xs bg-zinc-100">
                {CURRENCIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`px-3 py-2 font-bold transition-colors ${
                      currency === c ? "bg-zinc-900 text-white shadow-sm" : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* STATUT PREMIUM / DÉCLENCHEUR STRIPE */}
              {isPaidTier ? (
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-500/50 bg-black text-emerald-400 font-mono shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                  <span className="font-black text-xs uppercase tracking-wider">
                    {fr ? "✓ ACCÈS ILLIMITÉ ACTIF" : "✓ UNLIMITED ACTIVE"}
                  </span>
                </div>
              ) : (
                <div
                  onClick={() => setShowPremiumModal(true)}
                  className="cursor-pointer flex items-center gap-2.5 px-4 py-2 rounded-xl border border-amber-500/40 bg-zinc-900 text-white shadow-lg hover:border-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
                >
                  <span className="text-xs bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm animate-pulse">
                    ★ {fr ? "ILLIMITÉ" : "UNLIMITED"} ({PRICES[currency].symbol}{PRICES[currency].amount})
                  </span>
                </div>
              )}

              {/* SÉPARATEUR DE LANGUES */}
              <div className="flex border border-zinc-200 rounded-xl overflow-hidden font-mono text-xs font-bold">
                <button
                  onClick={() => handleChangerLangue("fr")}
                  className={`px-3 py-2 cursor-pointer ${fr ? "bg-zinc-900 text-white" : "bg-zinc-50 text-zinc-400 hover:text-zinc-600"}`}
                >
                  FR ({books.filter((b) => b.langue === "fr").length})
                </button>
                <button
                  onClick={() => handleChangerLangue("en")}
                  className={`px-3 py-2 cursor-pointer ${!fr ? "bg-zinc-900 text-white" : "bg-zinc-50 text-zinc-400 hover:text-zinc-600"}`}
                >
                  EN ({books.filter((b) => b.langue === "en").length})
                </button>
              </div>

              {/* IDENTIFIANT OU CONNEXION / INSCRIPTION */}
              {user ? (
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-600 bg-zinc-100 px-3 py-2 rounded-xl border border-zinc-200 font-mono font-bold">
                    🟢 {user.email}
                  </span>
                  <button
                    onClick={() => supabase.auth.signOut()}
                    className="text-xs text-red-600 hover:text-red-700 font-black uppercase tracking-wider cursor-pointer"
                  >
                    [ {fr ? "Déconnexion" : "Sign Out"} ]
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      triggerLoginClickEvent();
                      clearAuthInputs();
                      setShowSignInModal(true);
                    }}
                    className="px-5 py-2.5 border-2 border-zinc-900 text-zinc-900 rounded-xl hover:bg-zinc-900 hover:text-white transition-all font-black text-xs uppercase tracking-wider shadow-sm cursor-pointer"
                  >
                    {fr ? "Connexion" : "Sign In"}
                  </button>
                  <button
                    onClick={() => {
                      clearAuthInputs();
                      setShowSignUpModal(true);
                    }}
                    className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl transition-all font-black text-xs uppercase tracking-wider shadow-md hover:scale-[1.02] cursor-pointer"
                  >
                    {fr ? "S'inscrire" : "Sign Up"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* HERO BANNER AVEC MASCOTTE ORIGINALE */}
        <div className="max-w-7xl mx-auto px-6 py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-block text-[11px] font-mono tracking-widest text-cyan-600 font-black uppercase mb-2 border border-cyan-200 bg-cyan-50 px-3 py-1 rounded-lg">
              {fr ? "NICHOLAS GAGNON · COLLECTION D'AUTEUR & ÉDITION NUMÉRIQUE" : "NICHOLAS GAGNON · AUTHOR COLLECTION & DIGITAL EDITION"}
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter leading-[1.05] mb-3 uppercase bg-gradient-to-r from-zinc-950 via-cyan-900 to-cyan-600 bg-clip-text text-transparent drop-shadow-sm">
              {fr ? "La Librairie d'Auteur" : "Author's Bookstore"}
            </h1>
            <p className="text-zinc-500 max-w-xl text-xs md:text-sm font-sans leading-relaxed mb-6">
              {fr
                ? "Découvrez l'ensemble des romans, thrillers psychologiques, dark romances et sagas de Nicholas Gagnon au format EPUB sans DRM. Lisez un extrait au cœur de chaque livre ou achetez votre fichier définitif."
                : "Explore complete novels, psychological thrillers, dark romances, and sagas by Nicholas Gagnon in DRM-free EPUB format. Read a live excerpt from the core of each book or purchase your permanent file."}
            </p>

            <div className="flex items-center gap-4">
              <button
                onClick={scrollToCatalog}
                className="px-6 py-3.5 rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-mono text-xs font-black uppercase tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(6,182,212,0.35)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:scale-[1.02] flex items-center gap-2 cursor-pointer group"
              >
                <span>{fr ? "Consulter le catalogue" : "Browse the catalog"}</span>
                <span className="transform group-hover:translate-y-1 transition-transform text-sm">↓</span>
              </button>

              <span className="text-xs font-mono text-zinc-400 hidden sm:inline font-bold">
                {books.filter((b) => b.langue === lang).length} {fr ? "ouvrages disponibles" : "books available"}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <img
              src="/echo10.png"
              alt="EchoBooks System - Librairie Nicholas Gagnon"
              className="w-full max-w-[170px] md:max-w-[190px] h-auto object-contain drop-shadow-[0_10px_25px_rgba(6,182,212,0.15)]"
            />
          </div>
        </div>
      </section>

      {/* SÉPARATEUR DE SECTION SVG NÉON */}
      <div className="relative w-full h-20 bg-zinc-950 overflow-hidden -mt-1 z-20">
        <svg className="absolute top-0 left-0 w-full h-full text-white fill-current" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,0 L1440,0 L1440,30 Q1080,90 720,50 Q360,0 0,60 Z" />
        </svg>
        <svg className="absolute top-0 left-0 w-full h-full text-transparent fill-none pointer-events-none z-22" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,60 Q360,0 720,50 Q1080,90 1440,30" stroke="#06b6d4" strokeWidth="6" className="drop-shadow-[0_0_12px_#06b6d4]" />
        </svg>

        <button
          onClick={scrollToCatalog}
          className="absolute left-1/2 -translate-x-1/2 bottom-3 z-30 flex flex-col items-center group cursor-pointer"
          title={fr ? "Faire défiler vers le catalogue" : "Scroll to catalog"}
        >
          <div className="w-8 h-8 rounded-full bg-black/60 border border-cyan-400/60 flex items-center justify-center animate-bounce shadow-[0_0_15px_rgba(6,182,212,0.6)] group-hover:border-cyan-300">
            <svg className="w-4 h-4 text-cyan-400 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </button>
      </div>

      {/* BARRE DE RECHERCHE PAR TITRE OU THÈME */}
      <section className="max-w-xl mx-auto px-6 pt-5 pb-2 text-center relative z-10">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            fr
              ? `Rechercher un titre ou un thème (ex: enfant sociopathe, mafia, IA, survie)...`
              : `Search by title or theme (e.g., sociopath child, mafia, AI, survival)...`
          }
          className={`w-full rounded-2xl px-6 py-3.5 text-xs text-center outline-none transition-all border shadow-lg ${
            isDark
              ? "bg-zinc-900/90 border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400"
              : "bg-white border-zinc-200 text-zinc-900 placeholder:text-zinc-400 focus:border-cyan-500"
          }`}
        />
      </section>

      {/* SECTION DU CATALOGUE COMPLET (100% RENDU DANS LE HTML POUR GOOGLE ET LES IA) */}
      <main id="catalogue-livres" className="max-w-7xl mx-auto px-4 sm:px-6 pb-24 pt-4 relative z-10 scroll-mt-6">
        <div className="flex justify-between items-center mb-8 border-b border-zinc-800/20 pb-3">
          <span className={`font-mono text-xs font-bold uppercase tracking-wider ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
            {fr ? "Catalogue actif :" : "Active catalog:"}{" "}
            <span className="text-cyan-500 font-bold">{lang === "fr" ? "Français" : "English"}</span> ({livresFiltres.length})
          </span>
          <span className="text-cyan-500 font-mono text-xs font-bold">
            {fr ? "Catalogue intégral indexé" : "Full Indexed Catalog"}
          </span>
        </div>

        {livresFiltres.length === 0 ? (
          <div className={`text-center py-24 font-mono text-xs ${isDark ? "text-zinc-600" : "text-zinc-400"}`}>
            {fr ? "Aucun manuscrit trouvé pour cette recherche." : "No manuscripts found for this query."}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {livresFiltres.map((book) => {
              const isOwned = ownedBookIds.includes(book.id);

              return (
                <article
                  key={book.id}
                  className={`relative group rounded-3xl p-5 sm:p-6 transition-all duration-300 flex flex-col sm:flex-row gap-6 border ${
                    isDark
                      ? "bg-black/85 border-zinc-800 hover:border-cyan-500/50 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
                      : "bg-white border-zinc-200 hover:border-cyan-500/50 shadow-lg"
                  }`}
                >
                  {/* COUVERTURE AVEC PRIX */}
                  <div
                    onClick={() => setSelectedBook(book)}
                    className="relative w-full sm:w-48 h-72 rounded-2xl overflow-hidden shrink-0 bg-zinc-950 border border-zinc-800 shadow-xl cursor-pointer hover:scale-[1.02] transition-transform flex items-center justify-center"
                  >
                    <img
                      src={encodeURI(book.imageCouverture)}
                      alt={`${book.titre} - ${book.auteur}`}
                      className="w-full h-full object-cover group-hover:opacity-95 transition-opacity"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-black/85 backdrop-blur-md border border-cyan-400/60 text-cyan-300 font-mono text-xs font-black px-2.5 py-1 rounded-xl shadow-lg">
                      {PRICES[currency].symbol}{PRICES[currency].bookAmount}
                    </div>
                  </div>

                  {/* DÉTAILS ET COMMANDES */}
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest font-bold">
                          {book.categorie}
                        </span>

                        <div className="flex items-center gap-2">
                          {book.badge && (
                            <span className="bg-cyan-500 text-zinc-950 text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded-md shadow">
                              {book.badge}
                            </span>
                          )}
                          {isPaidTier && (
                            <span className="text-[10px] font-mono text-emerald-500 font-bold">
                              ✓ {fr ? "LECTURE ILLIMITÉE" : "UNLIMITED READING"}
                            </span>
                          )}
                        </div>
                      </div>

                      <h2 className="text-lg font-black uppercase leading-snug">
                        <Link
                          href={`/livres/${book.slug}`}
                          className={`hover:text-cyan-500 transition-colors ${isDark ? "text-white" : "text-zinc-900"}`}
                        >
                          {book.titre}
                        </Link>
                      </h2>

                      <p className="text-xs font-mono text-zinc-500">
                        {fr ? "Par" : "By"} {book.auteur} · {book.pages} {fr ? "pages" : "pages"}
                      </p>

                      <p className={`text-xs line-clamp-3 leading-relaxed ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                        {book.description}
                      </p>

                      {/* TAGS THÉMATIQUES POUR LES MOTEURS IA */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {book.themes.slice(0, 4).map((tag, i) => (
                          <span
                            key={i}
                            className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                              isDark
                                ? "bg-zinc-900 border-zinc-800 text-zinc-400"
                                : "bg-zinc-100 border-zinc-200 text-zinc-600"
                            }`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 space-y-2.5">
                      {isPaidTier ? (
                        <button
                          onClick={() => {
                            triggerBookDetailEvent(book);
                            setIsExcerptMode(false);
                            setReadingBook(book);
                          }}
                          className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black uppercase text-xs font-mono rounded-xl tracking-wider transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
                        >
                          📖 {fr ? "OUVRIR LA LISEUSE (COMPLET)" : "OPEN READER (FULL)"}
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            triggerBookDetailEvent(book);
                            setIsExcerptMode(true);
                            setReadingBook(book);
                          }}
                          className="w-full py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-mono font-bold uppercase text-xs rounded-xl tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                          <span>👀</span>
                          <span>{fr ? "LIRE UN EXTRAIT GRATUIT" : "READ FREE EXCERPT"}</span>
                        </button>
                      )}

                      {isOwned ? (
                        <button
                          onClick={() => handleDownloadFile(book)}
                          className="w-full py-3 bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border border-emerald-500/50 font-mono font-black text-xs rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                        >
                          <span>📥</span>
                          <span>{fr ? "TÉLÉCHARGER .EPUB (ACHETÉ)" : "DOWNLOAD .EPUB (OWNED)"}</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleDirectBookPurchase(book)}
                          disabled={isBuyingBook}
                          className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 text-zinc-950 font-mono font-black text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:scale-[1.01] uppercase tracking-wider disabled:opacity-50"
                        >
                          <span>🛒</span>
                          <span>
                            {fr
                              ? `ACHETER LE LIVRE · ${PRICES[currency].symbol}${PRICES[currency].bookAmount}`
                              : `BUY BOOK · ${PRICES[currency].symbol}${PRICES[currency].bookAmount}`}
                          </span>
                        </button>
                      )}

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setSelectedBook(book)}
                          className={`py-2 font-mono text-[11px] uppercase rounded-xl transition-colors border cursor-pointer font-bold ${
                            isDark
                              ? "bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 border-zinc-800"
                              : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border-zinc-200"
                          }`}
                        >
                          {fr ? "Aperçu rapide" : "Quick Preview"}
                        </button>

                        <Link
                          href={`/livres/${book.slug}`}
                          className={`py-2 font-mono text-[11px] uppercase rounded-xl transition-colors border font-bold text-center ${
                            isDark
                              ? "bg-zinc-900/60 hover:bg-zinc-800 text-cyan-400 border-zinc-800"
                              : "bg-zinc-100 hover:bg-zinc-200 text-cyan-700 border-zinc-200"
                          }`}
                        >
                          {fr ? "Page du livre →" : "Book Page →"}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* ── MODALE APERÇU RAPIDE ── */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center animate-in fade-in">
          <div
            className={`max-w-2xl w-full rounded-3xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto space-y-6 border ${
              isDark ? "bg-zinc-950 border-zinc-800 text-zinc-100" : "bg-white border-zinc-200 text-zinc-900"
            }`}
          >
            <button
              onClick={() => setSelectedBook(null)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white text-base p-1 cursor-pointer"
            >
              ✕
            </button>

            <div className="flex gap-5 sm:gap-6 items-start">
              <div className="w-28 sm:w-36 h-40 sm:h-52 rounded-2xl overflow-hidden bg-zinc-900 shrink-0 border border-zinc-800 relative shadow-xl">
                <img src={encodeURI(selectedBook.imageCouverture)} alt={selectedBook.titre} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-2 flex-1 min-w-0">
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest block font-black">
                  {selectedBook.categorie}
                </span>
                <h3 className="text-xl sm:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                  {selectedBook.titre}
                </h3>
                <p className="text-xs text-zinc-400 font-medium">Par {selectedBook.auteur}</p>
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-800">
                    📖 {selectedBook.pages} pages
                  </span>
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-800/60 font-bold">
                    ⚡ .EPUB sans DRM
                  </span>
                </div>
              </div>
            </div>

            <div className={`border-t pt-4 ${isDark ? "border-zinc-800" : "border-zinc-200"}`}>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2 font-black">
                {fr ? "Synopsis complet :" : "Full Synopsis:"}
              </span>
              <div className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${isDark ? "text-zinc-300" : "text-zinc-700"}`}>
                {selectedBook.description}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  const b = selectedBook;
                  setSelectedBook(null);
                  setIsExcerptMode(true);
                  setReadingBook(b);
                }}
                className="flex-1 py-4 bg-zinc-900 border border-zinc-700 hover:border-cyan-400 text-cyan-400 font-mono font-black text-xs rounded-2xl uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>📖</span>
                <span>{fr ? "LIRE UN EXTRAIT" : "READ EXCERPT"}</span>
              </button>

              {ownedBookIds.includes(selectedBook.id) ? (
                <button
                  onClick={() => {
                    handleDownloadFile(selectedBook);
                    setSelectedBook(null);
                  }}
                  className="flex-1 py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black uppercase text-xs font-mono rounded-2xl tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>📥</span>
                  <span>{fr ? "TÉLÉCHARGER .EPUB (ACHETÉ)" : "DOWNLOAD .EPUB"}</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    const b = selectedBook;
                    setSelectedBook(null);
                    handleDirectBookPurchase(b);
                  }}
                  disabled={isBuyingBook}
                  className="flex-1 py-4 bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-black uppercase text-xs font-mono rounded-2xl tracking-wider transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>🔒</span>
                  <span>
                    {fr
                      ? `ACHETER LE LIVRE (${PRICES[currency].symbol}${PRICES[currency].bookAmount})`
                      : `BUY BOOK (${PRICES[currency].symbol}${PRICES[currency].bookAmount})`}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── LISEUSE EPUB KOBO ── */}
      {readingBook && (
        <LecteurKobo
          book={readingBook}
          onClose={() => setReadingBook(null)}
          lang={lang}
          isPaidTier={isPaidTier}
          isExcerptMode={isExcerptMode}
          onUnlock={() => {
            setReadingBook(null);
            triggerPurchaseButtonClickEvent("Abonnement Illimite", PRICES[currency].amount);
            if (!user) {
              triggerLoginClickEvent();
              setShowSignInModal(true);
            } else {
              setShowPremiumModal(true);
            }
          }}
        />
      )}

      {/* ── MODALE CONTACT RESEND ── */}
      <ContactModal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        lang={lang}
        isDark={isDark}
      />

      {/* ── MODALE STRIPE ABONNEMENT PREMIUM ── */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[99999] p-6 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-zinc-950 border border-amber-500/50 rounded-3xl p-8 max-w-md w-full shadow-2xl text-zinc-100 text-center relative">
            <button
              type="button"
              onClick={() => setShowPremiumModal(false)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white text-sm p-1 cursor-pointer"
            >
              ✕
            </button>

            <div className="text-4xl mb-3">⚡</div>
            <h2 className="text-xl font-black text-white uppercase font-mono mb-1">
              {fr ? "Accès Illimité à la Bibliothèque" : "Unlimited Library Access"}
            </h2>
            <p className="text-xs text-zinc-400 mb-4 font-sans">
              {fr
                ? "Lisez tous les livres en entier dans le navigateur sans restriction."
                : "Read all complete manuscripts directly in your browser without limits."}
            </p>

            <div className="flex justify-center gap-2 mb-4 font-mono text-xs">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-3 py-1.5 rounded-xl font-bold border transition-all ${
                    currency === c
                      ? "bg-amber-500 text-zinc-950 border-amber-400 shadow-sm"
                      : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                  }`}
                >
                  {c} ({PRICES[c].symbol})
                </button>
              ))}
            </div>

            <div className="bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/40 rounded-2xl p-5 mb-4 text-left space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-amber-400 font-bold text-xs font-mono uppercase">
                  ★ {fr ? "ACCÈS ILLIMITÉ" : "UNLIMITED ACCESS"}
                </span>
                <span className="text-white font-black text-base font-mono">
                  {PRICES[currency].symbol}{PRICES[currency].amount}/{fr ? "mois" : "mo"}
                </span>
              </div>
              <ul className="text-zinc-300 text-xs space-y-2 font-mono">
                <li className="flex items-center gap-2 text-emerald-400">
                  ✓ <strong>{fr ? "Accès Illimité" : "Unlimited Access"}</strong> {fr ? "sur l'ensemble des titres" : "on all titles"}
                </li>
                <li className="flex items-center gap-2 text-emerald-400">
                  ✓ {fr ? "Lecture intégrale sans coupure" : "Full unhindered reading"}
                </li>
                <li className="flex items-center gap-2 text-zinc-400">
                  ✓ {fr ? "Historique et sauvegardes cloud" : "Cloud backups and progress tracking"}
                </li>
              </ul>
            </div>

            <div className="mb-5 flex justify-center">
              <StripeBadge />
            </div>

            <button
              onClick={() => {
                triggerPurchaseButtonClickEvent("Abonnement Illimite", PRICES[currency].amount);
                handleStripeCheckout();
              }}
              disabled={isCheckoutLoading}
              className="w-full py-4 rounded-2xl font-black text-xs uppercase tracking-wider text-black bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 transition-all shadow-[0_0_25px_rgba(245,158,11,0.3)] cursor-pointer disabled:opacity-50"
            >
              {isCheckoutLoading
                ? (fr ? "CHARGEMENT DE STRIPE..." : "LOADING STRIPE...")
                : (fr
                  ? `Passer en Illimité (${PRICES[currency].symbol}${PRICES[currency].amount}/mois)`
                  : `Unlock Unlimited (${PRICES[currency].symbol}${PRICES[currency].amount}/mo)`)}
            </button>
          </div>
        </div>
      )}

      {/* ── MODALE CONNEXION ── */}
      {showSignInModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60] p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 max-w-xl w-full shadow-2xl text-zinc-100 relative space-y-6">
            <button
              type="button"
              onClick={() => {
                setShowSignInModal(false);
                clearAuthInputs();
              }}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white text-lg p-2 cursor-pointer"
            >
              ✕
            </button>

            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-2xl font-black uppercase tracking-tight text-white">{fr ? "Connexion requise" : "Sign In Required"}</h2>
              <p className="text-sm text-zinc-400 font-sans mt-1">
                {fr ? "Connectez-vous pour finaliser votre commande et accéder à vos fichiers." : "Sign in to complete your order and access your files."}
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

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-zinc-800"></div>
              <span className="flex-shrink mx-4 text-xs font-mono text-zinc-500 uppercase">{fr ? "ou par courriel" : "or with email"}</span>
              <div className="flex-grow border-t border-zinc-800"></div>
            </div>

            {signInError && (
              <div className="bg-red-950/60 border border-red-500/60 rounded-2xl p-4 text-xs text-red-300 font-mono">
                ⚠️ {signInError}
              </div>
            )}
            {signInSuccess && (
              <div className="bg-emerald-950/60 border border-emerald-500/60 rounded-2xl p-4 text-xs text-emerald-300 font-mono">
                ✓ {signInSuccess}
              </div>
            )}

            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                  {fr ? "Adresse courriel" : "Email address"}
                </label>
                <input
                  type="email"
                  placeholder="nom@exemple.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                  {fr ? "Mot de passe" : "Password"}
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
                <button
                  onClick={handleForgotPassword}
                  type="button"
                  className="text-xs text-zinc-500 hover:text-cyan-400 transition-colors cursor-pointer mt-2"
                >
                  {fr ? "Mot de passe oublié ?" : "Forgot password?"}
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-black py-4 rounded-2xl text-sm uppercase tracking-wider font-mono transition-all cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] mt-2"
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

      {/* ── MODALE CRÉATION DE COMPTE ── */}
      {showSignUpModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-[60] p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 max-w-xl w-full shadow-2xl text-zinc-100 relative space-y-6">
            <button
              type="button"
              onClick={() => {
                setShowSignUpModal(false);
                clearAuthInputs();
              }}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white text-lg p-2 cursor-pointer"
            >
              ✕
            </button>

            <div className="border-b border-zinc-800 pb-4">
              <h2 className="text-2xl font-black uppercase tracking-tight text-white">{fr ? "Créer un compte" : "Create Account"}</h2>
              <p className="text-sm text-zinc-400 font-sans mt-1">
                {fr ? "Inscrivez-vous pour débloquer votre accès EPUB permanent." : "Sign up to unlock permanent EPUB access."}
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

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-zinc-800"></div>
              <span className="flex-shrink mx-4 text-xs font-mono text-zinc-500 uppercase">{fr ? "ou par courriel" : "or with email"}</span>
              <div className="flex-grow border-t border-zinc-800"></div>
            </div>

            {signUpError && (
              <div className="bg-red-950/60 border border-red-500/60 rounded-2xl p-4 text-xs text-red-300 font-mono">
                ⚠️ {signUpError}
              </div>
            )}
            {signUpSuccess && (
              <div className="bg-emerald-950/60 border border-emerald-500/60 rounded-2xl p-4 text-xs text-emerald-300 font-mono space-y-2">
                <div>✓ {signUpSuccess}</div>
                {resendEmail && (
                  <button
                    type="button"
                    disabled={resendCountdown > 0}
                    onClick={handleResendEmail}
                    className="underline text-cyan-400 disabled:opacity-50 cursor-pointer"
                  >
                    {resendCountdown > 0
                      ? `${fr ? "Renvoyer dans" : "Resend in"} ${resendCountdown}s`
                      : fr ? "Renvoyer le courriel" : "Resend email"}
                  </button>
                )}
              </div>
            )}

            <form onSubmit={handleEmailSignUp} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                  {fr ? "Votre adresse courriel" : "Email address"}
                </label>
                <input
                  type="email"
                  placeholder="nom@exemple.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                  {fr ? "Mot de passe (minimum 6 caractères)" : "Password (6 characters min.)"}
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-cyan-400 hover:bg-cyan-300 text-zinc-950 font-black py-4 rounded-2xl text-sm uppercase tracking-wider font-mono transition-all cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.3)] mt-2"
              >
                {fr ? "Créer mon compte" : "Create My Account"}
              </button>
            </form>

            <p className="text-center text-zinc-400 text-xs pt-2">
              {fr ? "Déjà un compte ? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => {
                  setShowSignUpModal(false);
                  clearAuthInputs();
                  setShowSignInModal(true);
                }}
                className="text-cyan-400 underline font-bold cursor-pointer"
              >
                {fr ? "Se connecter" : "Sign In"}
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── COMPOSANT CONTACT RESEND ──
function ContactModal({
  isOpen,
  onClose,
  lang,
  isDark,
}: {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  isDark: boolean;
}) {
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Librairie");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [statut, setStatut] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const fr = lang === "fr";

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatut("idle");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          email: email.trim(),
          category: category,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || (fr ? "Échec de l'envoi." : "Sending failed."));
      }

      setStatut("success");
      setEmail("");
      setSubject("");
      setMessage("");
      setTimeout(() => {
        setStatut("idle");
        onClose();
      }, 2500);
    } catch (err: any) {
      setStatut("error");
      setErrorMessage(err.message || (fr ? "Une erreur est survenue." : "An error occurred."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center animate-in fade-in">
      <div
        className={`rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl border ${
          isDark ? "bg-zinc-950 border-zinc-800 text-zinc-100" : "bg-white border-zinc-200 text-zinc-900"
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 text-sm cursor-pointer"
        >
          ✕
        </button>

        <div className="text-2xl mb-2">✉️</div>
        <h3 className="text-lg font-bold uppercase font-mono mb-1">
          {fr ? "Contacter l'Auteur & Support" : "Contact the Author & Support"}
        </h3>
        <p className="text-xs text-zinc-400 mb-6 font-sans">
          {fr
            ? "Pour toute question sur les manuscrits, les commandes ou la publication."
            : "For questions regarding manuscripts, orders, or publishing inquiries."}
        </p>

        {statut === "success" ? (
          <div className="p-6 text-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold space-y-2">
            <div>✓ {fr ? "Message transmis avec succès !" : "Message sent successfully!"}</div>
            <p className="text-[11px] font-sans font-normal opacity-80">
              {fr ? "Nous vous répondrons directement à votre adresse courriel." : "We will reply directly to your email address."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            {statut === "error" && (
              <div className="p-3 text-center rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-[11px]">
                ⚠️ {errorMessage}
              </div>
            )}

            <div>
              <label className="block text-zinc-400 text-[10px] uppercase mb-1">
                {fr ? "Votre adresse courriel" : "Your email address"}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nom@exemple.com"
                className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors ${
                  isDark
                    ? "bg-zinc-900 border-zinc-800 text-zinc-100 focus:border-cyan-400"
                    : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-cyan-500"
                }`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-zinc-400 text-[10px] uppercase mb-1">
                  {fr ? "Catégorie" : "Category"}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`w-full px-3 py-2.5 rounded-xl border outline-none transition-colors ${
                    isDark
                      ? "bg-zinc-900 border-zinc-800 text-zinc-100 focus:border-cyan-400"
                      : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-cyan-500"
                  }`}
                >
                  <option value="Librairie">{fr ? "Librairie / EPUB" : "Bookstore / EPUB"}</option>
                  <option value="Commande">{fr ? "Commande & Accès" : "Orders & Access"}</option>
                  <option value="Général">{fr ? "Autre demande" : "General Inquiry"}</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] uppercase mb-1">
                  {fr ? "Sujet" : "Subject"}
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={fr ? "Question sur Les Enfants Rois..." : "Inquiry about The Untouchable Child..."}
                  className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors ${
                    isDark
                      ? "bg-zinc-900 border-zinc-800 text-zinc-100 focus:border-cyan-400"
                      : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-cyan-500"
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-zinc-400 text-[10px] uppercase mb-1">
                {fr ? "Message" : "Message"}
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={fr ? "Écrivez votre message ici..." : "Write your message here..."}
                className={`w-full px-4 py-2.5 rounded-xl border outline-none transition-colors font-sans text-xs ${
                  isDark
                    ? "bg-zinc-900 border-zinc-800 text-zinc-100 focus:border-cyan-400"
                    : "bg-zinc-50 border-zinc-300 text-zinc-900 focus:border-cyan-500"
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-black uppercase text-xs font-mono rounded-xl tracking-wider transition-all cursor-pointer shadow-lg disabled:opacity-50"
            >
              {loading
                ? (fr ? "Transmission en cours..." : "Transmitting...")
                : (fr ? "Envoyer le message" : "Send message")}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// ── COMPOSANT DU LECTEUR EPUB RÉEL (EPUB.JS) ──
interface LecteurKoboProps {
  book: Book;
  onClose: () => void;
  lang: Lang;
  isPaidTier: boolean;
  isExcerptMode?: boolean;
  onUnlock?: () => void;
}

function LecteurKobo({
  book,
  onClose,
  lang,
  isPaidTier,
  isExcerptMode = false,
  onUnlock,
}: LecteurKoboProps) {
  const fr = lang === "fr";
  const viewerRef = useRef<HTMLDivElement>(null);
  const renditionRef = useRef<any>(null);
  const epubRef = useRef<any>(null);

  const [themeLiseuse, setThemeLiseuse] = useState<ReaderTheme>("sepia");
  const [fontSize, setFontSize] = useState<number>(18);
  const [progress, setProgress] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const [pagesTournees, setPagesTournees] = useState<number>(0);
  const [limiteExtraitAtteinte, setLimiteExtraitAtteinte] = useState<boolean>(false);

  const stylesTheme = {
    sepia: "bg-[#f4ecd8] text-[#2c2222] border-[#e2d5b8]",
    light: "bg-[#fafafa] text-[#111111] border-[#e5e5e5]",
    dark: "bg-[#0d0d0d] text-[#d1d5db] border-[#222222]",
  };

  const READER_COLORS = {
    sepia: { bg: "#f4ecd8", fg: "#2c2222" },
    light: { bg: "#fafafa", fg: "#111111" },
    dark: { bg: "#0d0d0d", fg: "#d1d5db" },
  };

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(false);
        setPagesTournees(0);
        setLimiteExtraitAtteinte(false);

        const ePub = (await import("epubjs")).default;
        const res = await fetch(encodeURI(book.epubUrl));
        if (!res.ok) throw new Error("Fichier EPUB introuvable");

        const buffer = await res.arrayBuffer();
        if (cancelled || !viewerRef.current) return;

        const epub = ePub(buffer);
        epubRef.current = epub;

        const rendition = epub.renderTo(viewerRef.current, {
          width: "100%",
          height: "100%",
          flow: "paginated",
          spread: "none",
        });
        renditionRef.current = rendition;

        rendition.on("relocated", (loc: any) => {
          if (epub.locations?.length()) {
            const p = epub.locations.percentageFromCfi(loc.start.cfi);
            setProgress(Math.round((p || 0) * 100));
          }
        });

        await rendition.display();
        if (cancelled) return;

        await epub.ready;
        await epub.locations.generate(1500);

        if (isExcerptMode && epub.locations?.length()) {
          const middleCfi = epub.locations.cfiFromPercentage(0.35);
          if (middleCfi) {
            await rendition.display(middleCfi);
          }
        }

        const currentLocation = rendition.currentLocation() as any;
        const cfi = currentLocation?.start?.cfi;
        if (cfi && epub.locations) {
          setProgress(Math.round((epub.locations.percentageFromCfi(cfi) || 0) * 100));
        }

        setLoading(false);
      } catch (e) {
        console.error(e);
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
      try { renditionRef.current?.destroy(); } catch { }
      try { epubRef.current?.destroy(); } catch { }
      renditionRef.current = null;
      epubRef.current = null;
    };
  }, [book, isExcerptMode]);

  useEffect(() => {
    const r = renditionRef.current;
    if (!r) return;
    const c = READER_COLORS[themeLiseuse];
    r.themes.override("color", c.fg);
    r.themes.override("background", c.bg);
    r.themes.fontSize(`${fontSize}px`);
  }, [themeLiseuse, fontSize, loading]);

  const handleNextPage = () => {
    if (isExcerptMode && pagesTournees >= 15) {
      setLimiteExtraitAtteinte(true);
      return;
    }
    renditionRef.current?.next();
    if (isExcerptMode) setPagesTournees((p) => p + 1);
  };

  const handlePrevPage = () => {
    renditionRef.current?.prev();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNextPage();
      if (e.key === "ArrowLeft") handlePrevPage();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, pagesTournees, isExcerptMode]);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in">
      <div
        className={`w-full max-w-5xl h-[95dvh] sm:h-[90vh] rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border transition-colors duration-300 relative ${stylesTheme[themeLiseuse]}`}
      >
        {/* BARRE D'OUTILS KOBO */}
        <div className="px-4 sm:px-6 py-2.5 sm:py-3 border-b border-inherit flex items-center justify-between text-xs font-mono select-none opacity-90 flex-wrap gap-2">
          <div className="flex items-center gap-2 max-w-[240px] sm:max-w-xs truncate">
            <span className="font-bold uppercase tracking-wider truncate">
              {book.titre}
            </span>
            {isExcerptMode && (
              <span className="text-[9px] bg-amber-500/20 text-amber-500 border border-amber-500/40 px-2 py-0.5 rounded font-black shrink-0">
                {fr ? "EXTRAIT (CŒUR DU LIVRE)" : "EXCERPT"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="flex items-center gap-1 bg-black/10 dark:bg-white/10 p-1 rounded-xl">
              <button
                onClick={() => setThemeLiseuse("light")}
                className={`w-6 h-6 rounded-lg text-xs flex items-center justify-center cursor-pointer ${
                  themeLiseuse === "light" ? "bg-white text-black shadow" : ""
                }`}
                title="Blanc Papier"
              >
                A
              </button>
              <button
                onClick={() => setThemeLiseuse("sepia")}
                className={`w-6 h-6 rounded-lg text-xs bg-[#e8dcbe] text-[#3c2f2f] flex items-center justify-center cursor-pointer ${
                  themeLiseuse === "sepia" ? "ring-2 ring-amber-700/50 shadow" : ""
                }`}
                title="Sépia Confort"
              >
                A
              </button>
              <button
                onClick={() => setThemeLiseuse("dark")}
                className={`w-6 h-6 rounded-lg text-xs bg-zinc-900 text-white flex items-center justify-center cursor-pointer ${
                  themeLiseuse === "dark" ? "ring-2 ring-cyan-400 shadow" : ""
                }`}
                title="Nuit Feutrée"
              >
                A
              </button>
            </div>

            <div className="flex items-center gap-1 border border-inherit rounded-xl px-2 py-0.5">
              <button
                onClick={() => setFontSize((s) => Math.max(14, s - 2))}
                className="px-1 text-xs hover:opacity-70 font-bold cursor-pointer"
              >
                A-
              </button>
              <span className="text-[10px]">{fontSize}px</span>
              <button
                onClick={() => setFontSize((s) => Math.min(32, s + 2))}
                className="px-1 text-sm hover:opacity-70 font-bold cursor-pointer"
              >
                A+
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1 hover:opacity-50 text-base font-bold cursor-pointer ml-1"
            >
              ✕
            </button>
          </div>
        </div>

        {/* ZONE DE LECTURE FLUIDE */}
        <div className="flex-1 min-h-0 relative px-2 sm:px-10 py-4">
          <div ref={viewerRef} className="w-full h-full" />

          {loading && !error && (
            <div className="absolute inset-0 flex items-center justify-center text-xs font-mono opacity-70">
              {fr ? "Ouverture de l'ouvrage…" : "Loading book…"}
            </div>
          )}

          {error && (
            <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-red-500 text-center px-6">
              {fr
                ? "Impossible d'ouvrir ce fichier EPUB. Vérifiez que le fichier existe bien dans /public/livres/."
                : "Unable to open this EPUB. Verify the file exists in /public/livres/."}
            </div>
          )}

          {/* POP-UP FIN D'EXTRAIT */}
          {limiteExtraitAtteinte && (
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-6 z-30 animate-in fade-in">
              <div className="max-w-md w-full bg-zinc-950 border border-amber-500/50 rounded-3xl p-8 text-center text-zinc-100 shadow-2xl">
                <div className="text-3xl mb-2">✨</div>
                <h3 className="font-mono font-black text-sm uppercase text-amber-400 mb-2">
                  {fr ? "Fin de l'échantillon découverte" : "End of sample excerpt"}
                </h3>
                <p className="text-xs text-zinc-400 font-sans leading-relaxed mb-6">
                  {fr
                    ? "Vous avez atteint la fin de l'extrait gratuit de ce livre. Débloquez l'accès illimité pour poursuivre votre lecture jusqu'au dénouement."
                    : "You have reached the end of the free preview for this book. Unlock unlimited access to continue reading to the very end."}
                </p>
                <div className="space-y-3">
                  <button
                    onClick={onUnlock}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black text-xs font-mono uppercase rounded-xl tracking-wider shadow-lg hover:brightness-110 cursor-pointer"
                  >
                    ★ {fr ? "Passer en Illimité" : "Unlock Unlimited"}
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white font-mono text-xs rounded-xl cursor-pointer"
                  >
                    {fr ? "Retour à la bibliothèque" : "Back to library"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* NAVIGATION INFÉRIEURE */}
        <div className="px-4 sm:px-6 py-2.5 sm:py-3 border-t border-inherit flex items-center justify-between text-xs font-mono select-none opacity-80">
          <button
            onClick={handlePrevPage}
            className="px-3 py-1.5 rounded-lg border border-inherit hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors"
          >
            ← {fr ? "Précédent" : "Previous"}
          </button>

          <span className="text-[11px] font-bold">
            {isExcerptMode
              ? `${fr ? "Extrait :" : "Excerpt:"} ${pagesTournees}/16 ${fr ? "pages" : "pages"}`
              : `${progress}%`}
          </span>

          <button
            onClick={handleNextPage}
            className="px-3 py-1.5 rounded-lg border border-inherit hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors"
          >
            {fr ? "Suivant" : "Next"} →
          </button>
        </div>
      </div>
    </div>
  );
}