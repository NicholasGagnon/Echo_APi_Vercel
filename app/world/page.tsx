"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import Link from "next/link";

// ── TYPES ─────────────────────────────────────────────────────────────────────
type Stage = "language" | "auth" | "continent" | "allegiance" | "chat";
type Lang  = "fr" | "en" | "zh";
type Continent = "na" | "cn" | "eu";
type CurrencyCode = "CAD" | "USD" | "EUR" | "CNY";

interface AIMessage {
  continent: Continent;
  round: 1 | 2;
  text: string;
  isFinal: boolean;
  loading: boolean;
}

interface DebateSession {
  id: string;
  question: string;
  continent: Continent;
  lang: Lang;
  messages: AIMessage[];
  created_at: string;
}

// ── CONSTANTES DU QUOTA ────────────────────────────────────────────────────────
const MAX_FREE_CREDITS = 5;
const REGEN_3H_MS = 3 * 60 * 60 * 1000;

// ── LOGOS ─────────────────────────────────────────────────────────────────────
const MicrosoftLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 23 23" fill="none">
    <path d="M0 0H11V11H0V0Z" fill="#F25022"/>
    <path d="M12 0H23V11H12V0Z" fill="#7FBA00"/>
    <path d="M0 12H11V23H0V12Z" fill="#00A4EF"/>
    <path d="M12 12H23V23H12V12Z" fill="#FFB900"/>
  </svg>
);

const GoogleLogo = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 2.18 2.18 4.94l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
  </svg>
);

// ── SLOGAN PAR LANGUE ─────────────────────────────────────────────────────────
const SLOGANS: Record<Lang, { main: string; sub: string }> = {
  fr: {
    main: "3 Empires. 1 Question. Alliance ou Chaos ?",
    sub:  "Trois civilisations. Une seule vérité à trouver.",
  },
  en: {
    main: "Three Powers. One Question. No Easy Answer.",
    sub:  "Three civilizations. One truth to uncover.",
  },
  zh: {
    main: "三方势力，一个问题，没有简单答案。",
    sub:  "三大文明。一个真理待揭晓。",
  },
};

// ── MANTRAS PAR CONTINENT ─────────────────────────────────────────────────────
const MANTRAS: Record<Continent, Record<Lang, string>> = {
  na: {
    fr: "Fais. Lance. Itère. Agis.",
    en: "Do. Ship. Iterate. Act.",
    zh: "做。发布。迭代。行动。",
  },
  cn: {
    fr: "La constance dépasse le talent. Persévère.",
    en: "Consistency beats talent. Persevere.",
    zh: "持之以恒胜过天赋。坚持。",
  },
  eu: {
    fr: "Comprendre avant d'agir. Réfléchis.",
    en: "Understand before acting. Think.",
    zh: "行动前先理解。深思。",
  },
};

// ── COPY ──────────────────────────────────────────────────────────────────────
const copy = {
  fr: {
    navLinks: [
      { label: "Facture rapide vers PDF",                       href: "https://echosai.ca/fastbilling" },
      { label: "Besoin d'un vrai avis avant achat ?",            href: "https://echosai.ca/avis" },
      { label: "Analyse ton projet",                             href: "https://echosai.ca/idea" },
      { label: "IA comportemental",                              href: "https://echosai.ca/chat" },
      { label: "Découvrez ce que votre projet pourrait devenir", href: "https://echosai.ca/1/hall" },
    ],
    authTitle: "Connexion requise",
    authSub: "Accède au débat mondial",
    google: "Continuer avec Google",
    microsoft: "Continuer avec Microsoft",
    email: "Connexion par courriel",
    signup: "Créer un compte",
    langTitle: "Choisissez votre langue",
    continentTitle: "Choisissez votre continent",
    continentSub: "Votre continent répond en dernier — son verdict clôt le débat.",
    allegianceTitle: "Choisissez votre allégeance",
    allegianceSub: "pour ta question au monde entier",
    allegianceConfirm: "Confirmer mon allégeance",
    allegianceDesc: (name: string) => `Vous représentez ${name}. Les autres continents parlent en premier — votre région a le dernier mot.`,
    chatPlaceholder: "Posez votre question au monde...",
    pseudoPlaceholder: "Votre pseudo (ex: NicholasG)",
    chatSend: "Envoyer",
    thinking: "Réflexion en cours...",
    finalVerdict: "Verdict final",
    change: "Changer",
    exit: "Quitter",
    advancedModel: "Modèle IA Avancé",
    round: "Tour",
    verdict: "★ VERDICT",
    enterPseudo: "Choisissez un pseudo pour entrer dans l'arène",
    confirm: "Entrer dans l'arène",
  },
  en: {
    navLinks: [
      { label: "Fast invoice to PDF",                href: "https://echosai.ca/fastbilling" },
      { label: "Need a real review before buying?",  href: "https://echosai.ca/avis" },
      { label: "Analyze your project",                href: "https://echosai.ca/idea" },
      { label: "Behavioral AI chat",                  href: "https://echosai.ca/chat" },
      { label: "Discover what your project could become", href: "https://echosai.ca/1/hall" },
    ],
    authTitle: "Sign in required",
    authSub: "Access the global debate",
    google: "Continue with Google",
    microsoft: "Continue with Microsoft",
    email: "Sign in with email",
    signup: "Create account",
    langTitle: "Choose your language",
    continentTitle: "Choose your continent",
    continentSub: "Your continent responds last — its verdict closes the debate.",
    allegianceTitle: "Choose your allegiance",
    allegianceSub: "for your question to the entire world",
    allegianceConfirm: "Confirm my allegiance",
    allegianceDesc: (name: string) => `You represent ${name}. The other continents speak first — your region gets the final word.`,
    chatPlaceholder: "Ask your question to the world...",
    pseudoPlaceholder: "Your handle (e.g. NicholasG)",
    chatSend: "Send",
    thinking: "Thinking...",
    finalVerdict: "Final verdict",
    change: "Change",
    exit: "Exit",
    advancedModel: "Advanced AI Model",
    round: "Round",
    verdict: "★ VERDICT",
    enterPseudo: "Choose a handle to enter the arena",
    confirm: "Enter the arena",
  },
  zh: {
    navLinks: [
      { label: "快速发票转PDF",           href: "https://echosai.ca/fastbilling" },
      { label: "购买前需要真实评价？",     href: "https://echosai.ca/avis" },
      { label: "分析你的项目",             href: "https://echosai.ca/idea" },
      { label: "行为AI聊天",               href: "https://echosai.ca/chat" },
      { label: "发现你的项目能成为什么",   href: "https://echosai.ca/1/hall" },
    ],
    authTitle: "需要登录",
    authSub: "进入全球辩论",
    google: "使用 Google 继续",
    microsoft: "使用 Microsoft 继续",
    email: "邮件登录",
    signup: "创建账户",
    langTitle: "选择您的语言",
    continentTitle: "选择您的大陆",
    continentSub: "您的大陆最后回应——其裁决将结束辩论。",
    allegianceTitle: "选择您的阵营",
    allegianceSub: "向全世界提出您的问题",
    allegianceConfirm: "确认我的阵营",
    allegianceDesc: (name: string) => `您代表${name}。其他大陆先发言——您的地区拥有最终决定权。`,
    chatPlaceholder: "向世界提出您的问题...",
    pseudoPlaceholder: "您的昵称（例如 NicholasG）",
    chatSend: "发送",
    thinking: "思考中...",
    finalVerdict: "最终裁决",
    change: "更改",
    exit: "退出",
    advancedModel: "高级AI模型",
    round: "轮",
    verdict: "★ 裁决",
    enterPseudo: "选择昵称进入竞技场",
    confirm: "进入竞技场",
  },
};

// ── CONTINENTS ────────────────────────────────────────────────────────────────
const CONTINENTS: Record<Continent, {
  label: Record<Lang, string>;
  flag: string;
  img: string;
  color: string;
  glow: string;
}> = {
  na: {
    label: { fr: "Amérique du Nord", en: "North America", zh: "北美洲" },
    flag: "🇺🇸",
    img: "/usa.png",
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.45)",
  },
  cn: {
    label: { fr: "Chine", en: "China", zh: "中国" },
    flag: "🇨🇳",
    img: "/chinoix.png",
    color: "#ef4444",
    glow: "rgba(239,68,68,0.45)",
  },
  eu: {
    label: { fr: "Europe", en: "Europe", zh: "欧洲" },
    flag: "🇪🇺",
    img: "/france.png",
    color: "#10b981",
    glow: "rgba(16,185,129,0.45)",
  },
};

const LANGS = [
  { code: "fr" as Lang, label: "Français", sub: "France · Québec · Afrique" },
  { code: "en" as Lang, label: "English",  sub: "USA · UK · Australia" },
  { code: "zh" as Lang, label: "中文",     sub: "中国 · 台湾 · 新加坡" },
];

// ── BACKGROUND DRAPEAUX ───────────────────────────────────────────────────────
const FlagBackground = ({ stage, continent }: { stage: Stage; continent: Continent | null }) => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {(Object.keys(CONTINENTS) as Continent[]).map((key, i) => {
      const c = CONTINENTS[key];
      const isActive = continent === key;
      const positions = [
        { top: "0", left: "0", width: "33.33%" },
        { top: "0", left: "33.33%", width: "33.33%" },
        { top: "0", left: "66.66%", width: "33.34%" },
      ];
      const pos = positions[i];
      const isLangOrAuth = stage === "language" || stage === "auth";
      return (
        <div key={key} className="absolute h-full transition-all duration-700"
          style={{
            ...pos,
            backgroundImage: `url(${c.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: isLangOrAuth ? 0.32 : isActive ? 0.15 : stage === "chat" ? 0.05 : 0.08,
            filter: isLangOrAuth
              ? "saturate(0.8) brightness(0.55)"
              : isActive
                ? "saturate(0.6) brightness(0.4)"
                : "saturate(0.15) brightness(0.3)",
          }} />
      );
    })}
    <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55" />
  </div>
);

function WorldContent() {
  const [user, setUser]               = useState<any>(null);
  const [stage, setStage]             = useState<Stage>("language");
  const [lang, setLang]               = useState<Lang>("fr");
  const [continent, setContinent]     = useState<Continent | null>(null);
  const [hovered, setHovered]         = useState<Continent | null>(null);
  const [pseudo, setPseudo]           = useState("");
  const [question, setQuestion]       = useState("");
  const [messages, setMessages]       = useState<AIMessage[]>([]);
  const [isLoading, setIsLoading]     = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [sessions, setSessions]       = useState<DebateSession[]>([]);

  // ── QUOTA & DEVISE ───────────────────────────────────────────────────────────
  const [worldAvailable, setWorldAvailable] = useState<number>(MAX_FREE_CREDITS);
  const [worldTier, setWorldTier]           = useState<"free"|"advantage"|"premium">("free");
  const [showQuotaPopup, setShowQuotaPopup] = useState(false);
  const [showAuthInPopup, setShowAuthInPopup] = useState(false);
  const [nextRegenIn, setNextRegenIn]       = useState<number>(0);
  const [currency, setCurrency]             = useState<CurrencyCode>("CAD");
  const [anonQuestions, setAnonQuestions]   = useState(0);

  const CURRENCIES: CurrencyCode[] = ["CAD","USD","EUR","CNY"];
  const PRICES: Record<string, {amount:string;symbol:string}> = {
    CAD: { amount:"3.99",  symbol:"CA$" },
    USD: { amount:"3.99",  symbol:"US$" },
    EUR: { amount:"3.99",  symbol:"€"   },
    CNY: { amount:"28.00", symbol:"¥ CNY" },
  };

  const [authMode, setAuthMode] = useState<"none" | "signin" | "signup">("none");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [authLoading2, setAuthLoading2] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);
  const bottomRef   = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const pseudoRef   = useRef<HTMLInputElement>(null);

  const t = copy[lang];
  const isPaidTier = worldTier === "advantage" || worldTier === "premium";

  // ── Persist & Load ───────────────────────────────────────────────────────────
  useEffect(() => {
    const savedLang      = sessionStorage.getItem("world_lang")      as Lang | null;
    const savedContinent = sessionStorage.getItem("world_continent")  as Continent | null;
    const savedStage     = sessionStorage.getItem("world_stage")      as Stage | null;
    const savedPseudo    = sessionStorage.getItem("world_pseudo")     || "";
    if (savedLang)      setLang(savedLang);
    if (savedContinent) setContinent(savedContinent as Continent);
    if (savedPseudo)    setPseudo(savedPseudo);

    try {
      const saved = localStorage.getItem("world_sessions");
      if (saved) setSessions(JSON.parse(saved));
    } catch {}

    try {
      const anonQ = parseInt(localStorage.getItem("world_anon_questions") || "0");
      setAnonQuestions(anonQ);
      if (!user) {
        setWorldAvailable(Math.max(0, MAX_FREE_CREDITS - anonQ));
      }
    } catch {}

    try {
      const savedMsgs = localStorage.getItem("world_messages");
      if (savedMsgs) {
        const msgs = JSON.parse(savedMsgs);
        if (msgs.length > 0) setMessages(msgs);
      }
    } catch {}

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        const { data: ps } = await supabase.from("world_pseudos")
          .select("pseudo").eq("user_id", session.user.id).maybeSingle();
        if (ps?.pseudo) { setPseudo(ps.pseudo); sessionStorage.setItem("world_pseudo", ps.pseudo); }
        await loadWorldQuotaState(session.user.id);
        await loadDebatesFromSupabase(session.user.id);
        if (savedStage && savedStage !== "auth" && savedStage !== "language") {
          setStage(savedStage);
        } else {
          setStage("continent");
        }
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_e, session) => {
      if (session?.user) {
        setUser(session.user);
        const s = sessionStorage.getItem("world_stage") as Stage | null;
        setStage(s && s !== "auth" && s !== "language" ? s : "continent");
        await loadWorldQuotaState(session.user.id);
      } else {
        setUser(null);
        setStage("language");
        sessionStorage.removeItem("world_stage");
        setMessages([]);
        try { localStorage.removeItem("world_messages"); } catch {}
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => { sessionStorage.setItem("world_stage", stage); }, [stage]);
  useEffect(() => { sessionStorage.setItem("world_lang", lang); }, [lang]);
  useEffect(() => { if (continent) sessionStorage.setItem("world_continent", continent); }, [continent]);
  useEffect(() => { sessionStorage.setItem("world_pseudo", pseudo); }, [pseudo]);

  useEffect(() => {
    if (messages.length > 0) {
      try { localStorage.setItem("world_messages", JSON.stringify(messages.filter(m => !m.loading))); }
      catch {}
    }
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: messages.length > 1 ? "smooth" : "instant" });
  }, [messages]);

  // 🎯 Curseur en bas (focus sur le champ texte) à l'arrivée sur l'arène WORLD
  useEffect(() => {
    if (stage === "chat") {
      const timer = setTimeout(() => {
        textareaRef.current?.focus();
        bottomRef.current?.scrollIntoView({ behavior: "instant" });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [stage, messages.length]);

  // ── Auth Handlers ────────────────────────────────────────────────────────────
  const startResend = () => {
    setResendCountdown(30);
    const iv = setInterval(() => setResendCountdown(p => { if (p <= 1) { clearInterval(iv); return 0; } return p - 1; }), 1000);
  };

  const handleEmailSignIn = async () => {
    setAuthError(null);
    if (!authEmail.trim() || !authPassword.trim()) { setAuthError(lang === "fr" ? "Courriel et mot de passe requis" : "Email and password required"); return; }
    setAuthLoading2(true);
    const { error } = await supabase.auth.signInWithPassword({ email: authEmail.trim(), password: authPassword });
    setAuthLoading2(false);
    if (error) setAuthError(error.message);
  };

  const handleEmailSignUp = async () => {
    setAuthError(null);
    if (!authEmail.trim() || !authPassword.trim()) { setAuthError(lang === "fr" ? "Courriel et mot de passe requis" : "Email and password required"); return; }
    setAuthLoading2(true);
    const trimmed = authEmail.trim();
    const { data, error } = await supabase.auth.signUp({
      email: trimmed, password: authPassword,
      options: { emailRedirectTo: `${window.location.origin}/world` },
    });
    setAuthLoading2(false);
    if (error) {
      if (error.message.includes("already") || error.message.includes("registered")) {
        setAuthError(lang === "fr" ? "Compte existant — connectez-vous." : "Account exists — sign in instead.");
      } else { setAuthError(error.message); }
    } else {
      if (data?.user && (!data.user.identities || data.user.identities.length === 0)) {
        setAuthError(lang === "fr" ? "Compte existant — connectez-vous." : "Account exists — sign in."); return;
      }
      setAuthSuccess(lang === "fr" ? "Lien envoyé ! Vérifiez votre boîte." : "Link sent! Check your inbox.");
      startResend();
    }
  };

  const handleResend = async () => {
    if (resendCountdown > 0) return;
    await supabase.auth.resend({ type: "signup", email: authEmail.trim(), options: { emailRedirectTo: `${window.location.origin}/world` } });
    startResend();
  };

  const handleGoogle = async () => {
    setAuthLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/world` },
    });
  };

  const handleMicrosoft = async () => {
    setAuthLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "azure",
      options: { redirectTo: `${window.location.origin}/world`, scopes: "openid profile email User.Read" },
    });
  };

  // ── Quotas ───────────────────────────────────────────────────────────────────
  const loadWorldQuotaState = async (uid: string) => {
    try {
      const { data } = await supabase.from("world_quotas")
        .select("*").eq("user_id", uid).maybeSingle();
      
      const now = Date.now();
      if (data) {
        const tier = (data.tier || "free") as "free"|"advantage"|"premium";
        setWorldTier(tier);
        if (tier === "advantage" || tier === "premium") {
          setWorldAvailable(999);
          return;
        }

        const lastRegen = new Date(data.last_regen || data.created_at).getTime();
        const elapsed = now - lastRegen;
        const recovered = Math.floor(elapsed / REGEN_3H_MS);
        const available = Math.min(MAX_FREE_CREDITS, (data.available ?? MAX_FREE_CREDITS) + recovered);

        setWorldAvailable(available);

        if (available < MAX_FREE_CREDITS) {
          setNextRegenIn(REGEN_3H_MS - (elapsed % REGEN_3H_MS));
        }
      } else {
        await supabase.from("world_quotas").insert({
          user_id: uid, available: MAX_FREE_CREDITS, tier: "free",
          last_regen: new Date().toISOString(),
        });
        setWorldAvailable(MAX_FREE_CREDITS);
        setWorldTier("free");
      }
    } catch {
      setWorldAvailable(MAX_FREE_CREDITS);
    }
  };

  const consumeWorldQuota = async (): Promise<boolean> => {
    if (worldTier === "premium" || worldTier === "advantage") return true;

    if (!user) {
      const newAnon = anonQuestions + 1;
      if (anonQuestions >= MAX_FREE_CREDITS) {
        setShowAuthInPopup(true);
        setShowQuotaPopup(true);
        return false;
      }
      setAnonQuestions(newAnon);
      setWorldAvailable(Math.max(0, MAX_FREE_CREDITS - newAnon));
      try { localStorage.setItem("world_anon_questions", String(newAnon)); } catch {}
      return true;
    }

    const now = Date.now();
    const { data } = await supabase.from("world_quotas")
      .select("*").eq("user_id", user.id).maybeSingle();

    let avail = data?.available ?? MAX_FREE_CREDITS;
    let lastRegen = data ? new Date(data.last_regen).getTime() : now;

    if (data && worldTier === "free") {
      const elapsed = now - lastRegen;
      const recovered = Math.floor(elapsed / REGEN_3H_MS);
      avail = Math.min(MAX_FREE_CREDITS, avail + recovered);
      if (recovered > 0) lastRegen = now;
    }

    if (avail < 1) {
      const elapsed = now - lastRegen;
      setNextRegenIn(REGEN_3H_MS - (elapsed % REGEN_3H_MS));
      setShowQuotaPopup(true);
      return false;
    }

    const newVal = avail - 1;
    setWorldAvailable(newVal);

    await supabase.from("world_quotas").upsert({
      user_id: user.id,
      available: newVal,
      tier: worldTier,
      last_regen: new Date(lastRegen).toISOString(),
      updated_at: new Date().toISOString(),
    }, { onConflict: "user_id" });

    return true;
  };

  const formatRegen = (ms: number) => {
    const m = Math.ceil(ms / 60000);
    const h = Math.floor(m / 60);
    const min = m % 60;
    if (lang === "fr") return h > 0 ? `${h}h ${min}min` : `${min} min`;
    if (lang === "zh") return h > 0 ? `${h}小时${min}分钟` : `${min}分钟`;
    return h > 0 ? `${h}h ${min}min` : `${min} min`;
  };

  const selectLang = (l: Lang) => { setLang(l); setStage("continent"); };
  const selectContinent = (c: Continent) => { setContinent(c); setStage("allegiance"); };

  const confirmAllegiance = async () => {
    if (user && pseudo.trim()) {
      await supabase.from("world_pseudos").upsert({
        user_id: user.id, pseudo: pseudo.trim(),
        updated_at: new Date().toISOString(),
      }, { onConflict: "user_id" });
    }
    setStage("chat");
    setTimeout(() => textareaRef.current?.focus(), 100);
    fetch("/api/world/conversation", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ warmup: true, question: "ping" }),
    }).catch(() => {});
  };

  const saveSession = async (q: string, msgs: AIMessage[]) => {
    if (!continent || !user) return;
    const session: DebateSession = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      question: q, continent, lang,
      messages: msgs.filter(m => !m.loading),
      created_at: new Date().toISOString(),
    };

    setSessions(prev => {
      const updated = [session, ...prev].slice(0, 50);
      try { localStorage.setItem("world_sessions", JSON.stringify(updated)); } catch {}
      return updated;
    });

    try {
      await supabase.from("world_debates").insert({
        id:         session.id,
        user_id:    user.id,
        question:   session.question,
        continent:  session.continent,
        lang:       session.lang,
        messages:   session.messages,
        created_at: session.created_at,
      });
    } catch (e) {
      console.warn("[WORLD] Supabase save error:", e);
    }
  };

  const loadDebatesFromSupabase = async (uid: string) => {
    try {
      const { data, error } = await supabase
        .from("world_debates")
        .select("*")
        .eq("user_id", uid)
        .order("created_at", { ascending: true })
        .limit(20);

      if (error) throw error;
      if (data && data.length > 0) {
        const allMessages: AIMessage[] = [];
        for (const debate of data) {
          if (allMessages.length > 0) {
            allMessages.push({
              continent: "na" as Continent,
              round: 1,
              text: `── ${debate.question} ──`,
              isFinal: false,
              loading: false,
            });
          }
          allMessages.push(...(debate.messages || []));
        }
        if (allMessages.length > 0) {
          setMessages(allMessages);
          try { localStorage.setItem("world_messages", JSON.stringify(allMessages)); } catch {}
        }
      }
    } catch (e) {
      console.warn("[WORLD] Chargement historique Supabase:", e);
    }
  };

  const callContinent = async (c: Continent, contextSoFar: string, isFinal: boolean, round: 1 | 2): Promise<string> => {
    try {
      const res = await fetch("/api/world/conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question, continent: c, lang, context: contextSoFar,
          isFinal, round, userId: user?.id, maxChars: 650,
        }),
      });
      const data = await res.json();
      return (data.response || data.error || "...").substring(0, 650);
    } catch {
      return lang === "fr" ? "Erreur de connexion." : lang === "en" ? "Connection error." : "连接错误。";
    }
  };

  const router = useRouter();

  const sendLastDebateToChat = () => {
    if (messages.length === 0) return;

    // Récupérer le dernier débat (depuis la dernière question "── question ──")
    const lastSepIdx = messages.findLastIndex(m => m.text.startsWith("──"));
    const lastQuestion = lastSepIdx !== -1
      ? messages[lastSepIdx].text.replace(/^──\s*|\s*──$/g, "")
      : (lang === "fr" ? "Débat World" : "World Debate");

    const debateMsgs = lastSepIdx !== -1
      ? messages.slice(lastSepIdx + 1).filter(m => !m.loading)
      : messages.filter(m => !m.loading);

    if (debateMsgs.length === 0) return;

    // Contexte formatté avec le protocole WORLD
    const debateTranscription = debateMsgs.map(m => {
      const cLabel = CONTINENTS[m.continent].label[lang];
      const tag = m.isFinal ? "★ VERDICT FINAL DU CONSEIL MONDIAL" : `TOUR ${m.round}`;
      return `[${cLabel.toUpperCase()} · ${tag}]\n${m.text}`;
    }).join("\n\n");

    const contextIntro = `[CONTEXTE DE L'EXPÉRIENCE WORLD]
CONCEPT DE WORLD

WORLD est une expérience de débat entre trois allégeances symboliques représentant trois grandes sphères de développement de l'IA :

🇨🇳 Chine — représente l'allégeance chinoise dans l'expérience.
🇺🇸 Amérique du Nord — représente l'allégeance nord-américaine.
🇪🇺 Europe — représente l'allégeance européenne.

Ces catégories sont un dispositif narratif et expérimental de WORLD, et non des affirmations factuelles sur l'origine, les opinions ou les valeurs des modèles utilisés.

Les modèles d'IA utilisés par WORLD sont placés dans ces rôles afin de créer trois perspectives distinctes. Il ne faut donc jamais présenter comme un fait qu'un modèle « est chinois », « est américain », « est européen », ou qu'il représente officiellement la culture, le gouvernement ou la population de son continent.

Dans le débat, les trois allégeances sont encouragées à défendre leur perspective respective et à répondre aux arguments des autres. Le résultat est volontairement une confrontation de perspectives, pas une représentation objective des positions réelles de ces régions.

Ton rôle ici est différent :

Tu es l'interlocuteur qui reçoit le débat terminé. Tu ne fais pas partie des trois allégeances. Tu ne dois pas créer une quatrième position.

Tu dois utiliser le débat comme contexte et aider l'utilisateur à comprendre ce qui s'est passé pendant le débat, ce que chaque allégeance a défendu, où elles se sont opposées, où elles se sont rejointes et pourquoi le verdict final est arrivé à cette conclusion.

Ne transforme pas les positions exprimées pendant le débat en faits sur la Chine, l'Europe ou l'Amérique du Nord. Lorsque tu parles de leurs arguments, utilise des formulations comme « la position chinoise dans ce débat », « l'allégeance européenne » ou « le camp nord-américain ».

Le débat est terminé.

--- DÉBAT REÇU ---
Question initiale: "${lastQuestion}"

${debateTranscription}
-------------------`;

    const userPrompt = lang === "fr"
      ? `J'aimerais analyser et débriefer ce débat mondial avec toi.`
      : lang === "en"
      ? `I'd like to debrief and analyze this world debate with you.`
      : `我想和你一起分析和复盘这场全球辩论。`;

    const echoPrompt = lang === "fr"
      ? `J'ai bien reçu la transcription complète du débat sur la question : "${lastQuestion}". Tu as une question sur le débat ?`
      : lang === "en"
      ? `I have received the complete transcript of the debate regarding: "${lastQuestion}". Do you have a question about the debate?`
      : `我已收到关于问题“${lastQuestion}”的完整辩论记录。你对这场辩论有什么疑问吗？`;

    const userInitialMessage = `${userPrompt}

${contextIntro}`;

    const raws = [
      `You: ${userInitialMessage}`,
      `Echo: ${echoPrompt}`,
    ];

    try {
      sessionStorage.setItem("world_debate_to_chat", JSON.stringify({
        title: `🌍 ${lastQuestion.length > 30 ? lastQuestion.slice(0, 30) + "…" : lastQuestion}`,
        raws,
      }));
      router.push("/chat");
    } catch (e) {
      console.error("[WORLD TO CHAT] Error saving session:", e);
      router.push("/chat");
    }
  };

  const [activeSpeakerStatus, setActiveSpeakerStatus] = useState<{
    continent: Continent;
    round: 1 | 2;
    isFinal: boolean;
    text: string;
  } | null>(null);

  const handleSubmit = async () => {
    if (!question.trim() || !continent || isLoading) return;
    const allowed = await consumeWorldQuota();
    if (!allowed) return;
    setIsLoading(true);
    const currentQuestion = question;
    setQuestion("");

    setMessages(prev => prev.length > 0 ? [...prev, {
      continent: "na" as Continent, round: 1,
      text: `── ${currentQuestion} ──`, isFinal: false, loading: false,
    }] : prev);

    const others = (Object.keys(CONTINENTS) as Continent[]).filter(k => k !== continent);
    const [first, second] = others.sort(() => Math.random() - 0.5);
    const sequence: { c: Continent; round: 1 | 2; isFinal: boolean }[] = [
      { c: first,     round: 1, isFinal: false },
      { c: second,    round: 1, isFinal: false },
      { c: continent, round: 1, isFinal: false },
      { c: first,     round: 2, isFinal: false },
      { c: second,    round: 2, isFinal: false },
      { c: continent, round: 2, isFinal: true  },
    ];

    let contextSoFar = `Question: ${currentQuestion}\n\n`;

    for (let stepIdx = 0; stepIdx < sequence.length; stepIdx++) {
      const step = sequence[stepIdx];
      const { c, round, isFinal } = step;
      const continentName = CONTINENTS[c].label[lang];

      // 🎭 Annonce théâtrale au centre avant l'apparition de la carte
      let announceText = "";
      if (isFinal) {
        announceText = lang === "fr"
          ? `🌍 LE CONSEIL MONDIAL DOIT MAINTENANT TRANCHER`
          : lang === "en"
          ? `🌍 THE GLOBAL COUNCIL MUST NOW RENDER ITS VERDICT`
          : `🌍 世界理事会现在必须做出裁决`;
      } else if (round === 1) {
        announceText = lang === "fr"
          ? `🔵 ${continentName.toUpperCase()} PREND LA PAROLE`
          : lang === "en"
          ? `🔵 ${continentName.toUpperCase()} TAKES THE FLOOR`
          : `🔵 ${continentName} 发表立场`;
      } else {
        announceText = lang === "fr"
          ? `⚔️ ${continentName.toUpperCase()} RÉPLIQUE AUX ADVERSAIRES`
          : lang === "en"
          ? `⚔️ ${continentName.toUpperCase()} FORMULATES COUNTER-ARGUMENT`
          : `⚔️ ${continentName} 发起反驳`;
      }

      setActiveSpeakerStatus({ continent: c, round, isFinal, text: announceText });
      // Pause dramatique légère de 600ms pour savourer le passage de relais
      await new Promise(r => setTimeout(r, 650));

      setMessages(prev => [...prev, { continent: c, round, text: "", isFinal, loading: true }]);
      const text = await callContinent(c, contextSoFar, isFinal, round);
      contextSoFar += `[${CONTINENTS[c].label.en} — round ${round}${isFinal ? " VERDICT" : ""}]: ${text}\n\n`;
      setMessages(prev => {
        const idx = [...prev].reverse().findIndex(m => m.continent === c && m.round === round && m.loading);
        if (idx === -1) return prev;
        const realIdx = prev.length - 1 - idx;
        return prev.map((m, i) => i === realIdx ? { ...m, text, loading: false } : m);
      });
      await new Promise(r => setTimeout(r, 350));
    }

    setActiveSpeakerStatus(null);
    setMessages(prev => {
      const completedMsgs = prev.filter(m => !m.loading);
      const sepIdx = completedMsgs.findLastIndex(m => m.text.startsWith("──"));
      const sessionMsgs = completedMsgs.slice(sepIdx + 1);
      saveSession(currentQuestion, sessionMsgs);
      return prev;
    });
    setIsLoading(false);
  };

  const myC = continent ? CONTINENTS[continent] : null;

  // ══════════════════════════════════════════════════════════════════════════════
  // RENDER: LANGUAGE
  // ══════════════════════════════════════════════════════════════════════════════
  if (stage === "language") return (
    <div className="fixed inset-0 bg-black flex flex-col overflow-hidden">
      <FlagBackground stage="language" continent={null} />

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 gap-8">
        <div className="flex items-center gap-4 -mt-8">
          <img src="/echo2.png" alt="Echo" className="w-16 h-16 rounded-2xl object-contain"
            style={{ filter: "drop-shadow(0 0 12px rgba(6,182,212,0.5))" }} />
          <span className="text-white font-black font-mono text-3xl tracking-widest">WORLD</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xl">
          {LANGS.map(({ code, label, sub }) => (
            <button key={code} onClick={() => selectLang(code)}
              className="flex-1 group relative overflow-hidden rounded-2xl border-2 border-zinc-800 hover:border-cyan-500 bg-black/60 hover:bg-zinc-900/80 backdrop-blur-sm transition-all duration-300 p-6 text-center"
              onMouseOver={e => (e.currentTarget.style.boxShadow = "0 0 25px rgba(6,182,212,0.15)")}
              onMouseOut={e => (e.currentTarget.style.boxShadow = "none")}
            >
              <div className="text-white text-xl font-black mb-1">{label}</div>
              <div className="text-zinc-600 text-xs font-mono">{sub}</div>
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>
          ))}
        </div>

        <p className="text-zinc-800 text-xs font-mono">echosai.ca · WORLD v1.0</p>
      </div>
    </div>
  );

  // ══════════════════════════════════════════════════════════════════════════════
  // RENDER: AUTH
  // ══════════════════════════════════════════════════════════════════════════════
  if (stage === "auth") return (
    <div className="fixed inset-0 bg-black flex flex-col overflow-hidden">
      <FlagBackground stage={stage} continent={continent} />

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 gap-6">
        <div className="text-center mb-2">
          <p className="font-black text-white/20 tracking-tight"
            style={{ fontSize: "clamp(1rem, 2.5vw, 1.5rem)" }}>
            {SLOGANS[lang].main}
          </p>
        </div>

        <div className="w-full max-w-sm">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img src="/echo2.png" alt="Echo" className="w-7 h-7 rounded-lg object-contain" />
            <span className="text-white font-black font-mono text-lg tracking-widest">WORLD</span>
          </div>

          <div className="bg-black/70 border border-zinc-800 rounded-2xl p-6 space-y-3 backdrop-blur-md">
            <div className="text-center mb-4">
              <h2 className="text-white font-bold">{t.authTitle}</h2>
              <p className="text-zinc-500 text-sm mt-0.5">{t.authSub}</p>
            </div>

            <button onClick={handleGoogle} disabled={authLoading}
              className="w-full flex items-center gap-3 px-4 py-3 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 hover:border-cyan-500/40 rounded-xl transition-all duration-200 group disabled:opacity-50">
              <GoogleLogo />
              <span className="text-white text-sm font-medium flex-1 text-left">{t.google}</span>
            </button>

            <button onClick={handleMicrosoft} disabled={authLoading}
              className="w-full flex items-center gap-3 px-4 py-3 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 hover:border-cyan-500/40 rounded-xl transition-all duration-200 group disabled:opacity-50">
              <MicrosoftLogo />
              <span className="text-white text-sm font-medium flex-1 text-left">{t.microsoft}</span>
            </button>

            {authMode === "none" && (
              <div className="flex gap-2 pt-1">
                <button onClick={() => { setAuthMode("signin"); setAuthError(null); setAuthSuccess(null); }}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-600 rounded-xl transition-all text-xs text-zinc-400 hover:text-white font-medium">
                  ✉ {t.email}
                </button>
                <button onClick={() => { setAuthMode("signup"); setAuthError(null); setAuthSuccess(null); }}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 bg-cyan-600/10 hover:bg-cyan-600/20 border border-cyan-500/20 hover:border-cyan-500/50 rounded-xl transition-all text-xs text-cyan-500 font-medium">
                  {t.signup}
                </button>
              </div>
            )}

            {authMode !== "none" && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-zinc-400 text-xs font-mono">
                    {authMode === "signin"
                      ? (lang === "fr" ? "Connexion" : "Sign in")
                      : (lang === "fr" ? "Créer un compte" : "Create account")}
                  </span>
                  <button onClick={() => { setAuthMode("none"); setAuthError(null); setAuthSuccess(null); }}
                    className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">✕</button>
                </div>
                <input type="email" value={authEmail} onChange={e => setAuthEmail(e.target.value)}
                  placeholder={lang === "fr" ? "Courriel" : "Email"}
                  className="w-full px-3 py-2.5 bg-zinc-900/80 border border-zinc-700 focus:border-cyan-500/50 rounded-xl text-sm text-white placeholder-zinc-600 outline-none transition-colors" />
                <input type="password" value={authPassword} onChange={e => setAuthPassword(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") authMode === "signin" ? handleEmailSignIn() : handleEmailSignUp(); }}
                  placeholder={lang === "fr" ? "Mot de passe (min 6 car.)" : "Password (min 6 chars)"}
                  className="w-full px-3 py-2.5 bg-zinc-900/80 border border-zinc-700 focus:border-cyan-500/50 rounded-xl text-sm text-white placeholder-zinc-600 outline-none transition-colors" />
                {authError && <p className="text-red-400 text-xs font-mono px-1">{authError}</p>}
                {authSuccess && (
                  <div className="space-y-2">
                    <p className="text-emerald-400 text-xs font-mono px-1">✓ {authSuccess}</p>
                    <button onClick={handleResend} disabled={resendCountdown > 0}
                      className="w-full py-2 rounded-xl text-xs font-mono border transition-all disabled:opacity-40"
                      style={{ borderColor: "#10b981", color: "#10b981" }}>
                      {resendCountdown > 0
                        ? (lang === "fr" ? `Renvoyer dans ${resendCountdown}s` : `Resend in ${resendCountdown}s`)
                        : (lang === "fr" ? "↺ Renvoyer le lien" : "↺ Resend link")}
                    </button>
                  </div>
                )}
                {!authSuccess && (
                  <button onClick={authMode === "signin" ? handleEmailSignIn : handleEmailSignUp}
                    disabled={authLoading2}
                    className="w-full py-2.5 rounded-xl text-sm font-bold text-white transition-all disabled:opacity-50"
                    style={{ background: authMode === "signin" ? "#3f3f46" : "#0891b2" }}>
                    {authLoading2 ? "..." : authMode === "signin"
                      ? (lang === "fr" ? "Se connecter" : "Sign in")
                      : (lang === "fr" ? "Créer mon compte" : "Create account")}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════════════════════════════════════════════
  // RENDER: CONTINENT
  // ══════════════════════════════════════════════════════════════════════════════
  if (stage === "continent") return (
    <div className="fixed inset-0 bg-black flex flex-col">

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-start pt-8 pointer-events-none transition-opacity duration-500"
        style={{ opacity: hovered ? 0 : 1 }}>
        <div className="flex items-center gap-2 mb-3">
          <img src="/echo2.png" alt="Echo" className="w-6 h-6 rounded object-contain opacity-60" />
          <span className="text-zinc-500 text-xs font-mono uppercase tracking-widest">WORLD</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-6 mb-2"
          style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)" }}>
          <span className="font-black"
            style={{
              backgroundImage: "url(/usa.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 0 12px rgba(59,130,246,0.8)) brightness(1.4) saturate(1.5)",
            }}>
            {lang === "fr" ? "3 Empires." : lang === "en" ? "3 Empires." : "3个帝国。"}
          </span>
          <span className="font-black"
            style={{
              backgroundImage: "url(/chinoix.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 0 12px rgba(239,68,68,0.8)) brightness(1.4) saturate(1.5)",
            }}>
            {lang === "fr" ? "1 Question." : lang === "en" ? "1 Question." : "1个问题。"}
          </span>
          <span className="font-black"
            style={{
              backgroundImage: "url(/france.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 0 12px rgba(16,185,129,0.8)) brightness(1.4) saturate(1.5)",
            }}>
            {lang === "fr" ? "Alliance ou Chaos ?" : lang === "en" ? "Alliance or Chaos?" : "联盟还是混沌？"}
          </span>
        </div>
        <div className="text-center px-6 pb-2">
          <p className="text-white font-black"
            style={{
              fontSize: "clamp(0.8rem, 1.5vw, 1.1rem)",
              textShadow: "0 0 20px rgba(255,255,255,0.15), 0 2px 10px rgba(0,0,0,0.9)",
              opacity: 0.9,
            }}>
            {t.continentTitle}
          </p>
          <p className="text-zinc-500 text-xs mt-1 font-mono">{t.continentSub}</p>
        </div>
      </div>

      <div className="relative z-10 flex flex-row" style={{ height: "100%" }}>
        {(Object.keys(CONTINENTS) as Continent[]).map((key) => {
          const c = CONTINENTS[key];
          const isHov = hovered === key;
          return (
            <button key={key}
              onClick={() => selectContinent(key)}
              onMouseEnter={() => setHovered(key)}
              onMouseLeave={() => setHovered(null)}
              className="flex-1 relative overflow-hidden flex flex-col items-center justify-center transition-all duration-500 outline-none"
              style={{
                border: `2px solid ${isHov ? c.color : "transparent"}`,
                boxShadow: isHov ? `inset 0 0 80px ${c.glow}, 0 0 40px ${c.glow}` : "none",
              }}
            >
              <div className="absolute inset-0 transition-all duration-500"
                style={{
                  backgroundImage: `url(${c.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: isHov ? 0.35 : 0.12,
                  filter: isHov ? "saturate(1.1)" : "saturate(0.2) brightness(0.5)",
                }} />
              <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{ background: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.15) 2px,rgba(0,0,0,0.15) 4px)" }} />
              <div className="absolute inset-x-0 top-0 h-px transition-all duration-300"
                style={{ background: isHov ? c.color : "transparent", boxShadow: isHov ? `0 0 8px ${c.color}` : "none" }} />
              <div className="absolute inset-x-0 bottom-0 h-px transition-all duration-300"
                style={{ background: isHov ? c.color : "transparent", boxShadow: isHov ? `0 0 8px ${c.color}` : "none" }} />

              <div className="relative z-10 text-center px-4">
                <div className="mx-auto mb-4 overflow-hidden transition-all duration-300"
                  style={{
                    width: isHov ? 110 : 80, height: isHov ? 72 : 52,
                    borderRadius: "8px",
                    border: `2px solid ${isHov ? c.color : c.color + "50"}`,
                    boxShadow: isHov ? `0 0 25px ${c.glow}` : "none",
                  }}>
                  <img src={c.img} alt={c.label[lang]} className="w-full h-full object-cover" />
                </div>
                <div className="text-white font-black text-2xl sm:text-4xl font-mono tracking-wider uppercase"
                  style={{ textShadow: isHov ? `0 0 20px ${c.color}` : "none" }}>
                  {c.label[lang]}
                </div>
                <p className="text-xs font-mono italic mt-2 mb-3 transition-all duration-300"
                  style={{ color: isHov ? c.color : "rgba(255,255,255,0.15)" }}>
                  {MANTRAS[key][lang]}
                </p>
                <div className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full inline-block transition-all duration-300"
                  style={{
                    border: `1px solid ${isHov ? c.color : "rgba(255,255,255,0.08)"}`,
                    color: isHov ? c.color : "rgba(255,255,255,0.2)",
                  }}>
                  {t.advancedModel}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  // ══════════════════════════════════════════════════════════════════════════════
  // RENDER: ALLEGIANCE + PSEUDO
  // ══════════════════════════════════════════════════════════════════════════════
  if (stage === "allegiance" && continent) {
    const c = CONTINENTS[continent];
    return (
      <div className="fixed inset-0 bg-black/92 backdrop-blur-md flex items-center justify-center p-6 z-50">
        <FlagBackground stage={stage} continent={continent} />

        <div className="relative z-10 w-full max-w-md text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <img src="/echo2.png" alt="Echo" className="w-6 h-6 rounded object-contain opacity-70" />
            <span className="text-zinc-600 text-xs font-mono uppercase tracking-widest">WORLD</span>
          </div>

          <div className="mx-auto mb-4 overflow-hidden rounded-xl"
            style={{ width: 120, height: 78, border: `2px solid ${c.color}`, boxShadow: `0 0 30px ${c.glow}` }}>
            <img src={c.img} alt={c.label[lang]} className="w-full h-full object-cover" />
          </div>

          <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border inline-block mb-3"
            style={{ color: c.color, borderColor: c.color, boxShadow: `0 0 8px ${c.glow}` }}>
            {c.label[lang]}
          </span>

          <h2 className="text-white text-2xl font-black font-mono uppercase tracking-wide mb-1">
            {t.allegianceTitle}
          </h2>
          <p className="text-zinc-500 text-sm mb-5">{t.allegianceSub}</p>

          <div className="bg-black/80 border rounded-2xl p-5 mb-4 text-left"
            style={{ borderColor: `${c.color}60`, boxShadow: `0 0 30px ${c.glow}` }}>
            <p className="text-zinc-300 text-sm leading-relaxed mb-4">
              {t.allegianceDesc(c.label[lang])}
            </p>
            <label className="text-xs font-mono uppercase tracking-wider mb-1.5 block" style={{ color: c.color }}>
              {t.enterPseudo}
            </label>
            <input
              ref={pseudoRef}
              type="text"
              value={pseudo}
              onChange={e => setPseudo(e.target.value.slice(0, 20))}
              onKeyDown={e => { if (e.key === "Enter" && pseudo.trim()) confirmAllegiance(); }}
              placeholder={t.pseudoPlaceholder}
              className="w-full bg-zinc-900/80 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors"
              style={{ borderColor: `${c.color}40` }}
              autoFocus
            />
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStage("continent")}
              className="flex-1 py-3 rounded-xl border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-all text-sm font-medium">
              {t.change}
            </button>
            <button
              onClick={confirmAllegiance}
              disabled={!pseudo.trim()}
              className="flex-1 py-3 rounded-xl font-bold text-sm uppercase tracking-wider text-white transition-all disabled:opacity-30"
              style={{ background: c.color, boxShadow: `0 0 15px ${c.glow}` }}
            >
              {t.confirm}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // RENDER: CHAT
  // ══════════════════════════════════════════════════════════════════════════════
  return (
    <div className="fixed inset-0 bg-black flex flex-col overflow-hidden">
      <FlagBackground stage={stage} continent={continent} />

      {/* ── HEADER MINCE ET UNIFIÉ DE L'ÉCOSYSTÈME ── */}
      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md px-4 py-2 shrink-0 z-40 relative">
        <div className="max-w-full mx-auto flex justify-between items-center relative">
          
          <div className="flex items-center gap-3">
            <Link
              href="/outil"
              className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-black text-[11px] uppercase tracking-wider transition-all shadow-[0_0_12px_rgba(6,182,212,0.4)] animate-pulse"
            >
              ⚡ {lang === "fr" ? "RETOUR AUX OUTILS" : "BACK TO TOOLS"}
            </Link>
            <Link href="/outil" className="text-xs font-mono font-black tracking-[0.2em] text-white uppercase">
              ECHOBOOKS WORLD
            </Link>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono relative">
            <div className="flex border border-zinc-800 rounded-lg overflow-hidden font-mono text-[10px] bg-zinc-900">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-0.5 font-bold transition-colors ${currency === c ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"}`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div 
              onClick={() => !isPaidTier && setShowQuotaPopup(true)} 
              className="cursor-pointer flex items-center gap-2 px-3 py-1 rounded-xl border border-amber-500/40 bg-zinc-900 text-white shadow-lg hover:border-amber-400 transition-all"
            >
              <span className="text-[10px] text-zinc-400 font-bold uppercase">{lang === "fr" ? "Débats :" : "Debates:"}</span>
              <span className={`font-bold font-mono ${worldAvailable === 0 ? "text-red-400" : "text-cyan-400"}`}>
                {isPaidTier ? "∞ ILLIMITÉ" : `${worldAvailable}/${MAX_FREE_CREDITS} ${lang === "fr" ? "disponibles" : "available"}`}
              </span>
              {!isPaidTier && (
                <span className="text-[9px] bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse">
                  ★ ILLIMITÉ ({PRICES[currency].symbol}{PRICES[currency].amount})
                </span>
              )}
            </div>

            <div className="flex border border-zinc-800 rounded-lg overflow-hidden font-mono text-[10px]">
              <button onClick={() => setLang("fr")} className={`px-2 py-0.5 ${lang === "fr" ? "bg-white text-zinc-950 font-bold" : "bg-zinc-900 text-zinc-400 hover:text-zinc-200"}`}>FR</button>
              <button onClick={() => setLang("en")} className={`px-2 py-0.5 ${lang === "en" ? "bg-white text-zinc-950 font-bold" : "bg-zinc-900 text-zinc-400 hover:text-zinc-200"}`}>EN</button>
              <button onClick={() => setLang("zh")} className={`px-2 py-0.5 ${lang === "zh" ? "bg-white text-zinc-950 font-bold" : "bg-zinc-900 text-zinc-400 hover:text-zinc-200"}`}>ZH</button>
            </div>

            {myC && (
              <div className="flex items-center gap-1.5 cursor-pointer bg-zinc-900 px-2 py-1 rounded-lg border border-zinc-800" onClick={() => setStage("allegiance")}>
                <div className="overflow-hidden rounded shrink-0" style={{ width: 20, height: 14, border: `1px solid ${myC.color}60` }}>
                  <img src={myC.img} alt={myC.label[lang]} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-mono hidden sm:block" style={{ color: myC.color }}>
                  {pseudo || myC.label[lang]}
                </span>
              </div>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded-md border border-zinc-800">
                  🟢 {user.email}
                </span>
                <button onClick={() => supabase.auth.signOut()} className="text-[10px] text-red-500 hover:text-red-400 font-bold uppercase">
                  [ {lang === "fr" ? "Déconnexion" : "Sign Out"} ]
                </button>
              </div>
            ) : (
              <button onClick={() => { setShowAuthInPopup(true); setShowQuotaPopup(true); }} className="px-2.5 py-1 bg-white text-zinc-950 rounded-lg hover:bg-zinc-200 transition-all font-bold text-[10px]">
                {lang === "fr" ? "Connexion" : "Sign In"}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Messages Feed */}
      <div className="relative z-10 flex-1 overflow-y-auto px-3 sm:px-6 py-6 space-y-5 max-w-5xl w-full mx-auto">
        {messages.length === 0 && !isLoading && (
          <div className="flex items-center justify-center h-full min-h-[50vh]">
            <div className="text-center space-y-6 max-w-lg mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                {lang === "fr" ? "ARÈNE GÉOPOLITIQUE PRÊTE" : lang === "en" ? "GEOPOLITICAL ARENA READY" : "地缘政治竞技场就绪"}
              </div>
              <p className="font-black text-white/20 tracking-tight"
                style={{ fontSize: "clamp(1.3rem, 3vw, 2.2rem)" }}>
                {SLOGANS[lang].main}
              </p>
              <div className="flex gap-4 sm:gap-6 justify-center items-end">
                {(Object.keys(CONTINENTS) as Continent[]).map(k => {
                  const cc = CONTINENTS[k];
                  const isMe = k === continent;
                  return (
                    <div key={k} className="flex flex-col items-center gap-2 group">
                      <div className="overflow-hidden transition-all duration-300 transform group-hover:scale-105"
                        style={{
                          width: isMe ? 84 : 60, height: isMe ? 54 : 38,
                          borderRadius: "8px",
                          border: `2px solid ${isMe ? cc.color : cc.color + "30"}`,
                          boxShadow: isMe ? `0 0 20px ${cc.glow}` : "none",
                        }}>
                        <img src={cc.img} alt={cc.label[lang]} className="w-full h-full object-cover"
                          style={{ filter: isMe ? "saturate(1.2)" : "saturate(0.3) brightness(0.5)" }} />
                      </div>
                      <span className="text-xs font-mono font-bold tracking-wider"
                        style={{ color: isMe ? cc.color : "#52525b" }}>
                        {cc.label[lang]}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="text-zinc-500 text-xs font-mono bg-zinc-950/60 border border-zinc-900 rounded-xl py-2.5 px-4 inline-block">
                {lang === "fr" ? "💡 Posez votre question ci-dessous pour déclencher les 6 délibérations" : lang === "en" ? "💡 Ask your question below to trigger the 6 deliberations" : "💡 在下方提出您的问题以触发6次审议"}
              </p>
            </div>
          </div>
        )}

        {messages.map((msg, idx) => {
          const c = CONTINENTS[msg.continent];
          const isMine = msg.continent === continent;
          const isSep = msg.text.startsWith("──");

          if (isSep) {
            const cleanQuestion = msg.text.replace(/^──\s*|\s*──$/g, "");
            return (
              <div key={idx} className="my-6 pt-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-400/80 bg-cyan-950/60 border border-cyan-500/30 px-3 py-0.5 rounded-full">
                    {lang === "fr" ? "QUESTION SOUMISE AU MONDE" : lang === "en" ? "QUESTION SUBMITTED TO THE WORLD" : "向世界提出的问题"}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
                </div>
                <div className="text-center bg-zinc-950/70 border border-zinc-800 rounded-2xl p-4 shadow-xl backdrop-blur-md">
                  <p className="text-white font-medium text-base sm:text-lg tracking-wide italic">
                    "{cleanQuestion}"
                  </p>
                </div>
              </div>
            );
          }

          // Déterminer la position dans le tour du débat actif
          const isVerdict = msg.isFinal;
          const isRound1 = msg.round === 1;

          // Calcul de la disposition en alternance (Haut-Gauche, Haut-Droite, Milieu-Gauche, Milieu-Droite...)
          const validDebateMsgs = messages.slice(0, idx + 1).filter(m => !m.text.startsWith("──"));
          const stepNumber = validDebateMsgs.length; // 1 à 6
          const isAlignLeft = stepNumber % 2 === 1; // 1, 3, 5 à gauche

          // Message 6 : LE VERDICT DU CONSEIL MONDIAL
          if (isVerdict) {
            return (
              <div
                key={idx}
                className="mt-8 mb-4 animate-in fade-in zoom-in-95 duration-700 w-full"
              >
                <div
                  className="relative overflow-hidden rounded-2xl border-2 p-5 sm:p-7 backdrop-blur-xl transition-all world-verdict-card world-scanline"
                  style={{
                    borderColor: c.color,
                    background: `linear-gradient(135deg, rgba(0,0,0,0.92) 0%, ${c.color}15 50%, rgba(0,0,0,0.95) 100%)`,
                    boxShadow: `0 0 45px ${c.glow}, inset 0 0 25px ${c.glow}`,
                  }}
                >
                  {/* Effet néon en haut */}
                  <div
                    className="absolute top-0 inset-x-0 h-1 opacity-80"
                    style={{ background: `linear-gradient(90deg, transparent, ${c.color}, #ffffff, ${c.color}, transparent)` }}
                  />

                  {/* En-tête du Verdict */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-8 sm:w-14 sm:h-9 rounded-lg overflow-hidden shrink-0 border-2 shadow-lg"
                        style={{ borderColor: c.color }}
                      >
                        <img src={c.img} alt={c.label[lang]} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-mono font-black tracking-widest text-white uppercase">
                            🌍 {lang === "fr" ? "CONSEIL MONDIAL" : lang === "en" ? "GLOBAL COUNCIL" : "世界理事会"}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse">
                            {t.verdict}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
                          {lang === "fr"
                            ? `Arbitrage suprême prononcé par ${c.label[lang]} (Votre Allégeance)`
                            : lang === "en"
                            ? `Final arbitration rendered by ${c.label[lang]} (Your Allegiance)`
                            : `由${c.label[lang]}（您的阵营）做出的最终裁决`}
                        </p>
                      </div>
                    </div>

                    <div className="text-right font-mono text-[10px] text-zinc-500">
                      <span className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300">
                        {lang === "fr" ? "DÉBAT CLÔTURÉ" : lang === "en" ? "DEBATE CONCLUDED" : "辩论结束"}
                      </span>
                    </div>
                  </div>

                  {/* Corps du message ou état de chargement */}
                  {msg.loading ? (
                    <div className="py-6 flex flex-col items-center justify-center gap-3 text-center">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: c.color, borderTopColor: "transparent" }} />
                        <span className="absolute inset-0 flex items-center justify-center text-xs">⚖️</span>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-mono font-bold tracking-wider uppercase text-white">
                          {lang === "fr" ? "DÉLIBÉRATION DU VERDICT FINAL..." : lang === "en" ? "DELIBERATING FINAL VERDICT..." : "正在审议最终裁决..."}
                        </p>
                        <p className="text-[11px] font-mono" style={{ color: c.color }}>
                          {lang === "fr" ? `Synthèse des 5 interventions adverses par ${c.label[lang]}` : lang === "en" ? `Synthesizing 5 preceding interventions by ${c.label[lang]}` : `${c.label[lang]}正在综合前5次发言`}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm sm:text-base leading-relaxed text-zinc-100 font-medium tracking-wide">
                        {msg.text}
                      </p>
                      <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
                          <span style={{ color: c.color }}>✓ {lang === "fr" ? "Décision enregistrée" : lang === "en" ? "Decision sealed" : "决议已封存"}</span>
                          <span>·</span>
                          <span className="text-zinc-600">EchosAI World Protocol</span>
                        </div>

                        {/* 🚀 Bouton vers /chat pour débriefing interactif */}
                        <button
                          type="button"
                          onClick={sendLastDebateToChat}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all cursor-pointer transform hover:scale-[1.02]"
                        >
                          <span>💬</span>
                          <span>
                            {lang === "fr"
                              ? "Débriefer ce débat avec l'IA →"
                              : lang === "en"
                              ? "Debrief this debate with AI →"
                              : "与AI复盘辩论 →"}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          }

          // Messages 1 à 5 (Débat & Répliques en cascade spatiale gauche/droite)
          return (
            <div
              key={idx}
              className={`w-full flex ${isAlignLeft ? "justify-start" : "justify-end"} animate-in fade-in slide-in-from-bottom-2 duration-400`}
            >
              <div
                className="w-full sm:w-[88%] lg:w-[82%] relative rounded-2xl border bg-zinc-950/85 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-zinc-700 shadow-xl world-card-pop"
                style={{
                  borderColor: msg.loading ? c.color : `${c.color}40`,
                  boxShadow: msg.loading ? `0 0 25px ${c.glow}` : `0 4px 20px rgba(0,0,0,0.4)`,
                }}
              >
                {/* Ligne néon latérale */}
                <div
                  className="absolute top-3 bottom-3 w-1 rounded"
                  style={{
                    [isAlignLeft ? "left" : "right"]: 0,
                    background: c.color,
                    boxShadow: `0 0 10px ${c.color}`,
                  }}
                />

                {/* Header de la carte de transmission */}
                <div className={`flex items-center justify-between gap-2 mb-3 ${isAlignLeft ? "pl-2" : "pr-2"}`}>
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-9 h-6 rounded overflow-hidden shrink-0 border shadow-sm"
                      style={{ borderColor: c.color }}
                    >
                      <img
                        src={c.img}
                        alt={c.label[lang]}
                        className="w-full h-full object-cover"
                        style={{ filter: "saturate(1.1)" }}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-white">
                          {c.label[lang]}
                        </span>
                        <span
                          className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border uppercase"
                          style={{
                            borderColor: `${c.color}60`,
                            color: c.color,
                            background: `${c.color}15`,
                          }}
                        >
                          {isRound1
                            ? (lang === "fr" ? "Tour 1 · Position" : lang === "en" ? "Round 1 · Position" : "第1轮 · 立场")
                            : (lang === "fr" ? "Tour 2 · Réplique" : lang === "en" ? "Round 2 · Counter" : "第2轮 · 辩驳")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-zinc-500 hidden sm:inline">
                      🛰️ {lang === "zh"
                        ? (msg.continent === "cn" ? "真实AI · 中国" : msg.continent === "na" ? "真实AI · 北美洲" : "真实AI · 欧洲")
                        : lang === "fr"
                        ? (msg.continent === "cn" ? "Vraie IA · Chine" : msg.continent === "na" ? "Vraie IA · Amérique du Nord" : "Vraie IA · Europe")
                        : (msg.continent === "cn" ? "Real AI · China" : msg.continent === "na" ? "Real AI · North America" : "Real AI · Europe")}
                    </span>
                    {isMine && (
                      <span className="text-[9px] font-mono uppercase bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded border border-zinc-700">
                        {lang === "fr" ? "Votre camp" : lang === "en" ? "Your side" : "您的阵营"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Contenu ou État de transmission */}
                <div className={isAlignLeft ? "pl-2" : "pr-2"}>
                  {msg.loading ? (
                    <div className="py-3 flex items-center gap-3">
                      <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: c.color }} />
                        <span className="relative inline-flex rounded-full h-3 w-3" style={{ background: c.color }} />
                      </div>
                      <div className="space-y-0.5">
                        <span className="font-mono text-xs font-semibold text-white tracking-wide">
                          {isRound1
                            ? (lang === "fr" ? `🛰️ Transmission en direct de ${c.label[lang]}...` : lang === "en" ? `🛰️ Live transmission from ${c.label[lang]}...` : `🛰️ 来自${c.label[lang]}的实时传输...`)
                            : (lang === "fr" ? `⚔️ ${c.label[lang]} prépare sa réplique aux autres puissances...` : lang === "en" ? `⚔️ ${c.label[lang]} formulating counter-argument...` : `⚔️ ${c.label[lang]}正在准备反驳...`)}
                        </span>
                        <p className="font-mono text-[10px] text-zinc-500">
                          {lang === "fr" ? "Connexion neuronale établie · Analyse en cours" : lang === "en" ? "Neural link active · Analyzing position" : "神经网络连接已激活 · 正在分析立场"}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed text-zinc-300 font-normal">
                      {msg.text}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* 🎭 BANDEAU D'ANNONCE EN DIRECT DU LOCUTEUR (CENTRE) */}
        {activeSpeakerStatus && (
          <div className="py-3 flex justify-center sticky bottom-2 z-20 pointer-events-none">
            <div
              className="world-announce-banner flex items-center gap-3 px-5 py-2.5 rounded-2xl border backdrop-blur-xl shadow-2xl"
              style={{
                background: activeSpeakerStatus.isFinal ? "rgba(0, 0, 0, 0.92)" : "rgba(9, 9, 11, 0.9)",
                borderColor: CONTINENTS[activeSpeakerStatus.continent].color,
                boxShadow: `0 0 30px ${CONTINENTS[activeSpeakerStatus.continent].glow}`,
              }}
            >
              <span className="w-2.5 h-2.5 rounded-full animate-ping" style={{ background: CONTINENTS[activeSpeakerStatus.continent].color }} />
              <span className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-white">
                {activeSpeakerStatus.text}
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── POP-UP QUOTA UNIFIÉE ── */}
      {showQuotaPopup && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-[999999]">
          <div className="relative w-full max-w-sm bg-zinc-950 border border-amber-500/50 rounded-2xl p-6 shadow-2xl text-center">
            <button type="button" onClick={() => setShowQuotaPopup(false)} className="absolute top-4 right-4 text-zinc-500 hover:text-white text-sm p-1 cursor-pointer">✕</button>

            <div className="flex items-center justify-center gap-2 mb-3">
              <img src="/echo2.png" alt="Echo" className="w-5 h-5 rounded object-contain opacity-70" />
              <span className="text-zinc-500 text-xs font-mono uppercase tracking-widest">WORLD</span>
            </div>

            {showAuthInPopup ? (
              <div className="space-y-3">
                <div className="text-center mb-3">
                  <div className="text-2xl mb-2">⚡</div>
                  <h3 className="text-white font-black text-base mb-1">
                    {lang === "fr" ? "Quota Gratuit Atteint" : lang === "en" ? "Free Quota Reached" : "已达免费上限"}
                  </h3>
                  <p className="text-zinc-400 text-xs">
                    {lang === "fr" ? "Connecte-toi pour conserver tes crédits" : lang === "en" ? "Sign in to keep your credits" : "登录以保留您的额度"}
                  </p>
                </div>
                <button onClick={handleGoogle} disabled={authLoading}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-xl transition-all group">
                  <GoogleLogo />
                  <span className="text-white text-sm font-medium flex-1 text-left">{t.google}</span>
                </button>
                <button onClick={handleMicrosoft} disabled={authLoading}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-xl transition-all group">
                  <MicrosoftLogo />
                  <span className="text-white text-sm font-medium flex-1 text-left">{t.microsoft}</span>
                </button>
              </div>
            ) : (
              <div>
                <div className="text-3xl mb-2">⚡</div>
                <h3 className="text-white font-black text-base mb-1">
                  {lang === "fr" ? "Quota de 5 Débats Atteint" : lang === "en" ? "5-Debates Limit Reached" : "已达5次辩论上限"}
                </h3>
                <p className="text-zinc-400 text-xs mb-4">
                  {lang === "fr"
                    ? `Prochain crédit dans environ ${formatRegen(nextRegenIn)}. Ou débloquez l'accès illimité.`
                    : lang === "en"
                    ? `Next credit in about ${formatRegen(nextRegenIn)}. Or unlock unlimited access.`
                    : `${formatRegen(nextRegenIn)}后获得新额度。或解锁无限访问。`}
                </p>

                <div className="flex justify-center gap-2 mb-4 font-mono text-xs">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCurrency(c)}
                      className={`px-3 py-1 rounded-lg font-bold border transition-all ${
                        currency === c
                          ? "bg-amber-500 text-zinc-950 border-amber-400"
                          : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                      }`}
                    >
                      {c} ({PRICES[c].symbol})
                    </button>
                  ))}
                </div>

                <div className="bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/40 rounded-2xl p-4 mb-5 text-left space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-amber-400 font-bold text-xs font-mono uppercase">★ ECHOAI PREMIUM</span>
                    <span className="text-white font-black text-sm font-mono">
                      {PRICES[currency].symbol}{PRICES[currency].amount}/{lang === "fr" ? "mois" : "mo"}
                    </span>
                  </div>
                  <ul className="text-zinc-300 text-[11px] space-y-1.5 font-mono">
                    <li className="flex items-center gap-2 text-emerald-400">✓ <strong>Accès Illimité</strong> sur tous les outils</li>
                    <li className="flex items-center gap-2 text-emerald-400">✓ Priorité de traitement rapide</li>
                  </ul>
                </div>

                <button
                  onClick={async () => {
                    if (!user) {
                      setShowAuthInPopup(true);
                      return;
                    }
                    const res = await fetch("/api/stripe/create-checkout", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ plan: "world_advantage", currency, userId: user.id, userEmail: user.email }),
                    });
                    const d = await res.json();
                    if (d.url) window.location.href = d.url;
                  }}
                  className="w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider text-black bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] cursor-pointer"
                >
                  {lang === "fr" ? `Passer en Illimité (${PRICES[currency].symbol}${PRICES[currency].amount}/mois)` : `Unlock Unlimited (${PRICES[currency].symbol}${PRICES[currency].amount}/mo)`}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="relative z-10 shrink-0 border-t border-zinc-900/80 bg-black/60 backdrop-blur-sm p-3">
        {messages.some(m => m.isFinal && !m.loading) && !isLoading && (
          <div className="flex justify-center pb-2">
            <button
              type="button"
              onClick={sendLastDebateToChat}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 hover:bg-cyan-900/80 border border-cyan-500/40 text-cyan-300 text-[11px] font-mono transition-all shadow-[0_0_12px_rgba(6,182,212,0.25)] hover:scale-105"
            >
              <span>💬</span>
              <span>{lang === "fr" ? "Débriefer le dernier débat dans le Chat IA →" : lang === "en" ? "Debrief last debate in AI Chat →" : "在AI聊天中复盘上一场辩论 →"}</span>
            </button>
          </div>
        )}
        <div className="flex gap-2 max-w-3xl mx-auto">
          <textarea
            ref={textareaRef}
            value={question}
            onChange={e => setQuestion(e.target.value.slice(0, 500))}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSubmit(); } }}
            placeholder={t.chatPlaceholder}
            rows={2}
            disabled={isLoading}
            className="flex-1 bg-zinc-900/60 border border-zinc-800 focus:border-cyan-500/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 resize-none outline-none transition-colors disabled:opacity-50 backdrop-blur-sm"
          />
          <button
            onClick={handleSubmit}
            disabled={!question.trim() || isLoading}
            className="px-5 rounded-xl font-bold text-xs uppercase tracking-wider text-white transition-all disabled:opacity-30"
            style={{
              background: myC?.color || "#06b6d4",
              boxShadow: isLoading ? "none" : `0 0 12px ${myC?.glow || "rgba(6,182,212,0.4)"}`,
            }}
          >
            {isLoading ? "..." : t.chatSend}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function WorldPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-cyan-400 font-mono text-xs">Chargement...</div>}>
      <WorldContent />
    </Suspense>
  );
}