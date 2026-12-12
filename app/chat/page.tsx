"use client";

import React, { useEffect, useRef, useState, Suspense } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import { useApp } from "../../context/AppContext";

export const dynamic = "force-dynamic";

type ChatMessage = { raw: string; imageB64?: string };
type Conversation = { id: string; title: string; messages: string[]; summary: string; updatedAt: number };
type Currency = "CAD" | "USD" | "EUR";

const MAX_FREE_CREDITS = 20;
const REGEN_1H_MS = 60 * 60 * 1000;
const REGEN_ADD_AMOUNT = 3;

const CONV_SOURCE = "echo";
const LOCAL_CONV_KEY = "echo-conversation-v2";
const LOCAL_CONVOS_KEY = "echo-chat-local-convos";

const PRICES: Record<Currency, { amount: string; symbol: string }> = {
  CAD: { amount: "3.99", symbol: "CA$" },
  USD: { amount: "3.99", symbol: "US$" },
  EUR: { amount: "3.99", symbol: "€" },
};

const LOCAL_CUSTOM_TITLES_KEY = "echo-chat-custom-titles";

const loadCustomTitles = (): Record<string, string> => {
  try {
    const raw = localStorage.getItem(LOCAL_CUSTOM_TITLES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const saveCustomTitle = (convId: string, customTitle: string) => {
  try {
    const current = loadCustomTitles();
    current[convId] = customTitle;
    localStorage.setItem(LOCAL_CUSTOM_TITLES_KEY, JSON.stringify(current));
  } catch (e) {
    console.error("saveCustomTitle error:", e);
  }
};

const deriveTitle = (raws: string[], lang: string): string => {
  const first = raws.find(r => /^(You|Toi)\s*:/i.test(r));
  if (first) {
    const clean = first.replace(/^(You|Toi)\s*:\s*/i, "").trim();
    if (clean) return clean.length > 42 ? `${clean.slice(0, 42)}…` : clean;
  }
  return lang === "fr" ? "Nouvelle conversation" : "New conversation";
};

const saveLocalConvos = (convos: Conversation[]) => {
  try { localStorage.setItem(LOCAL_CONVOS_KEY, JSON.stringify(convos.filter(c => c.id.startsWith("local-") || c.id === "new"))); }
  catch (e) { console.error("localStorage save:", e); }
};

const loadLocalConvos = (): Conversation[] => {
  try {
    const raw = localStorage.getItem(LOCAL_CONVOS_KEY);
    const convos: Conversation[] = raw ? JSON.parse(raw) : [];
    const customTitles = loadCustomTitles();
    return convos.map(c => ({
      ...c,
      title: customTitles[c.id] || c.title || deriveTitle(c.messages || [], "fr"),
    }));
  } catch {
    return [];
  }
};

function ChatContent() {
  const { t, lang, setLang } = useApp();
  const fr = lang === "fr";

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [currentUserTier, setCurrentUserTier] = useState<string>("free");

  // Quotas
  const [availableQuota, setAvailableQuota] = useState<number>(MAX_FREE_CREDITS);
  const [nextRegenIn, setNextRegenIn] = useState<number>(0);

  const bottomRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Conversations
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isConvoPanelOpen, setIsConvoPanelOpen] = useState(true);
  const [editingConvoId, setEditingConvoId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  const handleStartRename = (e: React.MouseEvent, c: Conversation) => {
    e.stopPropagation();
    setEditingConvoId(c.id);
    setEditingTitle(c.title);
  };

  const handleSaveRename = (convId: string) => {
    const trimmed = editingTitle.trim();
    if (!trimmed) {
      setEditingConvoId(null);
      return;
    }

    saveCustomTitle(convId, trimmed);

    setConversations(prev => prev.map(c => c.id === convId ? { ...c, title: trimmed } : c));

    // Sauvegarder dans localStorage pour les convos locales
    const localConvos = loadLocalConvos();
    if (localConvos.some(c => c.id === convId)) {
      saveLocalConvos(localConvos.map(c => c.id === convId ? { ...c, title: trimmed } : c));
    }

    setEditingConvoId(null);
  };

  const handleCancelRename = () => {
    setEditingConvoId(null);
    setEditingTitle("");
  };

  // Modales & Auth
  const [currency, setCurrency] = useState<Currency>("CAD");
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  
  // Auth Form State
  const [authEmailMode, setAuthEmailMode] = useState<"signin" | "signup">("signin");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  // Tailles
  const [chatFontSize, setChatFontSize] = useState(15);
  const DEFAULT_INPUT_HEIGHT = 70;
  const [inputHeight, setInputHeight] = useState(DEFAULT_INPUT_HEIGHT);

  const increaseFontSize = () => setChatFontSize(s => Math.min(s + 1, 22));
  const decreaseFontSize = () => setChatFontSize(s => Math.max(s - 1, 11));

  const shrinkInput = () => {
    setInputHeight(prev => {
      const next = Math.max(44, Math.round(prev / 1.4));
      if (textareaRef.current) textareaRef.current.style.height = `${next}px`;
      return next;
    });
  };

  const resetInput = () => {
    setInputHeight(DEFAULT_INPUT_HEIGHT);
    setChatFontSize(15);
    if (textareaRef.current) textareaRef.current.style.height = `${DEFAULT_INPUT_HEIGHT}px`;
  };

  // Media & Chat State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageName, setSelectedImageName] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [, setEchoState] = useState("idle");

  const [selectedButtons, setSelectedButtons] = useState<string[]>([]);

  const buttonsLabels: Record<string, { fr: string; en: string }> = {
    clarity:    { fr: "1🧠 Clarté",          en: "1🧠 Clarity"       },
    humain:     { fr: "2👤 Humain",           en: "2👤 Human"         },
    critical:   { fr: "3⚔️ Regard Critique",  en: "3⚔️ Critical View" },
    expert:     { fr: "4🎓 Expert",           en: "4🎓 Expert"        },
    precision:  { fr: "5🎯 Précision",        en: "5🎯 Precision"     },
    philosophy: { fr: "6🏛️ Philosophie",     en: "6🏛️ Philosophy"   },
    strategy:   { fr: "7♟️ Stratégie",       en: "7♟️ Strategy"      },
    decompose:  { fr: "8🧩 Décomposer",      en: "8🧩 Decompose"     },
    refine:     { fr: "9❓ Affiner",          en: "9❓ Refine"         },
    double:     { fr: "10⚡ Double Regard",   en: "10⚡ Dual Vision"  },
  };
  const buttonsOrder = ["clarity", "humain", "critical", "expert", "precision", "philosophy", "strategy", "decompose", "refine", "double"];

  const serializeMsgs = (msgs: ChatMessage[]) => msgs.map(m => m.raw);
  const deserializeMsgs = (raws: string[]): ChatMessage[] => raws.map(r => ({ raw: r }));

  // ── FONCTIONS WARMUP API ──────────────────────────────────────────────────
  const isWarmedUpRef = useRef(false);

  const triggerApiWarmup = async () => {
    if (isWarmedUpRef.current) return;
    isWarmedUpRef.current = true;
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    try {
      // Pings de réveil asynchrones vers le serveur Render / Flask
      fetch(`${API_URL}/ping`).catch(() => {});
      fetch(`${API_URL}/horizon-warmup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ partial: "warmup" }),
      }).catch(() => {});
      fetch(`${API_URL}/world/warmup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ warmup: true }),
      }).catch(() => {});
    } catch (e) {
      // Ignorer silencieusement en arrière-plan
    }
  };

  const verifierStatutUser = async (uid: string) => {
    try {
      const { data: cData } = await supabase.from("chat_quotas").select("tier").eq("user_id", uid).maybeSingle();
      if (cData?.tier && cData.tier !== "free" && cData.tier !== "connected_free") {
        setCurrentUserTier(cData.tier); return;
      }
      setCurrentUserTier("free");
    } catch { setCurrentUserTier("free"); }
  };

  const chargerQuotaUtilisateur = async (uid: string) => {
    try {
      const { data } = await supabase
        .from("chat_quotas")
        .select("*")
        .eq("user_id", uid)
        .maybeSingle();

      const now = Date.now();
      if (data) {
        const tier = (data.tier || "free");
        setCurrentUserTier(tier);

        if (tier === "premium" || tier === "advantage") {
          setAvailableQuota(999);
          return;
        }

        const lastRegen = new Date(data.last_regen_at || data.created_at).getTime();
        const elapsed = now - lastRegen;
        const cycles = Math.floor(elapsed / REGEN_1H_MS);
        const available = Math.min(MAX_FREE_CREDITS, (data.available_credits ?? MAX_FREE_CREDITS) + (cycles * REGEN_ADD_AMOUNT));

        setAvailableQuota(available);

        if (available < MAX_FREE_CREDITS) {
          setNextRegenIn(REGEN_1H_MS - (elapsed % REGEN_1H_MS));
        }
      } else {
        await supabase.from("chat_quotas").insert({
          user_id: uid,
          available_credits: MAX_FREE_CREDITS,
          tier: "free",
          last_regen_at: new Date().toISOString(),
        });
        setAvailableQuota(MAX_FREE_CREDITS);
        setCurrentUserTier("free");
      }
    } catch {
      setAvailableQuota(MAX_FREE_CREDITS);
    }
  };

  const verifierQuotaAnonyme = () => {
    try {
      const savedAnon = parseInt(localStorage.getItem("chat_anon_used") || "0");
      setAvailableQuota(Math.max(0, MAX_FREE_CREDITS - savedAnon));
    } catch {
      setAvailableQuota(MAX_FREE_CREDITS);
    }
  };

  const consommerUnCredit = async (): Promise<boolean> => {
    return true; // Quota débloqué
  };

  const formatRegenTime = (ms: number) => {
    const minutes = Math.ceil(ms / 60000);
    return `${minutes} min`;
  };

  const loadConversationsFromDB = async (uid: string) => {
    const { data, error } = await supabase
      .from("echo_conversations").select("id, messages, summary, updated_at")
      .eq("user_id", uid).eq("source", CONV_SOURCE)
      .order("updated_at", { ascending: false });
    if (error) return [];
    const customTitles = loadCustomTitles();
    return (data || []).map(row => ({
      id: row.id,
      title: customTitles[row.id] || deriveTitle(row.messages || [], lang),
      messages: row.messages || [],
      summary: row.summary || "",
      updatedAt: new Date(row.updated_at).getTime(),
    })) as Conversation[];
  };

  const saveConversationToDB = async (uid: string, convId: string | null, raws: string[], currentSummary: string): Promise<string> => {
    const isNew = !convId || convId === "new" || convId.startsWith("local-");
    const customTitles = loadCustomTitles();
    const existingCustomTitle = convId ? customTitles[convId] : undefined;
    const updatedTitle = existingCustomTitle || deriveTitle(raws, lang);

    let savedId = convId || "new";

    if (isNew) {
      const { data, error } = await supabase
        .from("echo_conversations")
        .insert({
          user_id: uid,
          source: CONV_SOURCE,
          messages: raws,
          summary: currentSummary,
          updated_at: new Date().toISOString(),
        })
        .select("id")
        .single();

      if (!error && data?.id) {
        savedId = data.id;
      } else {
        console.error("[SUPABASE INSERT ERROR]", error);
      }
    } else {
      const { error } = await supabase
        .from("echo_conversations")
        .upsert({
          id: convId,
          user_id: uid,
          source: CONV_SOURCE,
          messages: raws,
          summary: currentSummary,
          updated_at: new Date().toISOString(),
        }, { onConflict: "id" });

      if (error) console.error("[SUPABASE UPSERT ERROR]", error);
    }

    setConversations(prev => {
      const exists = prev.some(c => c.id === savedId);
      if (exists) {
        return prev.map(c => c.id === savedId ? { ...c, messages: raws, title: c.title || updatedTitle, updatedAt: Date.now() } : c);
      }
      const newConvo: Conversation = { id: savedId, title: updatedTitle, messages: raws, summary: currentSummary, updatedAt: Date.now() };
      return [newConvo, ...prev.filter(c => c.id !== "new")];
    });

    setActiveConversationId(savedId);
    return savedId;
  };

  const initForUser = async (uid: string | null) => {
    // 🌍 Vérifier si un débat WORLD a été envoyé vers le chat
    let importedWorldRaws: string[] | null = null;
    let importedWorldTitle = "";
    try {
      const stored = sessionStorage.getItem("world_debate_to_chat");
      if (stored) {
        sessionStorage.removeItem("world_debate_to_chat");
        const parsed = JSON.parse(stored);
        if (parsed?.raws && Array.isArray(parsed.raws)) {
          importedWorldRaws = parsed.raws;
          importedWorldTitle = parsed.title || (fr ? "🌍 Débriefing Débat WORLD" : "🌍 WORLD Debate Debrief");
        }
      }
    } catch {}

    if (!uid) {
      const localConvos = loadLocalConvos();

      if (importedWorldRaws) {
        const newLocalId = `local-${Date.now()}`;
        const newConvo: Conversation = {
          id: newLocalId,
          title: importedWorldTitle,
          messages: importedWorldRaws,
          summary: "",
          updatedAt: Date.now(),
        };
        const updated = [newConvo, ...localConvos.filter(c => c.id !== "new")];
        setConversations(updated);
        setActiveConversationId(newLocalId);
        setMessages(deserializeMsgs(importedWorldRaws));
        saveLocalConvos(updated);
        localStorage.setItem(LOCAL_CONV_KEY, JSON.stringify(importedWorldRaws));
        return;
      }

      if (localConvos.length > 0) {
        setConversations(localConvos);
        setActiveConversationId(localConvos[0].id);
        setMessages(deserializeMsgs(localConvos[0].messages));
      } else {
        const empty: Conversation = { id: "new", title: fr ? "Nouvelle conversation" : "New conversation", messages: [], summary: "", updatedAt: Date.now() };
        setConversations([empty]);
        setActiveConversationId("new");
        setMessages([]);
      }
      return;
    }

    const list = await loadConversationsFromDB(uid);

    if (importedWorldRaws) {
      const savedId = await saveConversationToDB(uid, null, importedWorldRaws, "");
      const newConvo: Conversation = {
        id: savedId,
        title: importedWorldTitle,
        messages: importedWorldRaws,
        summary: "",
        updatedAt: Date.now(),
      };
      setConversations([newConvo, ...list.filter(c => c.id !== "new" && c.id !== savedId)]);
      setActiveConversationId(savedId);
      setMessages(deserializeMsgs(importedWorldRaws));
      localStorage.setItem(LOCAL_CONV_KEY, JSON.stringify(importedWorldRaws));
      return;
    }

    const finalList = list.length > 0 ? list : [{ id: "new", title: fr ? "Nouvelle conversation" : "New conversation", messages: [], summary: "", updatedAt: Date.now() }];
    setConversations(finalList);
    setActiveConversationId(finalList[0].id);
    setMessages(deserializeMsgs(finalList[0].messages));
  };

  useEffect(() => {
    // Échauffement automatique de l'API au montage
    triggerApiWarmup();

    supabase.auth.getSession().then(async ({ data: { session } }) => {
      const uid = session?.user?.id || null;
      setUserId(uid);
      await initForUser(uid);
      if (session?.user) {
        setUser(session.user);
        verifierStatutUser(uid);
        chargerQuotaUtilisateur(uid);
      } else {
        verifierQuotaAnonyme();
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_OUT" || !session?.user) {
        setUser(null);
        setUserId(null);
        await initForUser(null);
        setCurrentUserTier("free");
        verifierQuotaAnonyme();
        return;
      }
      if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        const uid = session.user.id;
        setUser(session.user);
        setUserId(uid);
        await initForUser(uid);
        verifierStatutUser(uid);
        chargerQuotaUtilisateur(uid);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleImageSelection = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImage(reader.result as string);
      setSelectedImageName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleButtonClick = (id: string) => {
    if (selectedButtons.includes(id)) {
      setSelectedButtons(selectedButtons.filter(b => b !== id));
    } else {
      if (selectedButtons.length < 2) {
        setSelectedButtons([...selectedButtons, id]);
      }
    }
  };

  const sendMessage = async () => {
    if (!input.trim() && !selectedImage) return;

    const autorise = await consommerUnCredit();
    if (!autorise) return;

    const userMessage = input.trim() || (fr ? "Analyse cette image." : "Analyze this image.");
    const imageToSend = selectedImage;
    const userRaw = `${fr ? "Toi" : "You"}: ${userMessage}`;
    const userEntry: ChatMessage = { raw: userRaw, imageB64: imageToSend ?? undefined };

    const baseMessages = [...messages, userEntry];
    setEchoState("thinking");
    setMessages([...baseMessages, { raw: "Echo: ..." }]);

    localStorage.setItem(LOCAL_CONV_KEY, JSON.stringify(serializeMsgs(baseMessages)));

    setInput("");
    setSelectedImage(null);
    setSelectedImageName("");

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          image: imageToSend,
          history: serializeMsgs(baseMessages),
          userTier: isPaidTier ? "premium" : "free",
          selectedButtons,
          source: "chat",
        }),
      });

      const data = await response.json();
      setEchoState("speaking");

      const generatedMsgs = [...baseMessages, { raw: `Echo: ${data.response || ""}` }];
      setMessages(generatedMsgs);

      localStorage.setItem(LOCAL_CONV_KEY, JSON.stringify(serializeMsgs(generatedMsgs)));

      if (userId) {
        await saveConversationToDB(userId, activeConversationId, serializeMsgs(generatedMsgs), "");
      } else {
        const updatedTitle = deriveTitle(serializeMsgs(generatedMsgs), lang);
        const localId = activeConversationId && activeConversationId.startsWith("local-") ? activeConversationId : `local-${Date.now()}`;
        const updatedConvo: Conversation = { id: localId, title: updatedTitle, messages: serializeMsgs(generatedMsgs), summary: "", updatedAt: Date.now() };
        
        setActiveConversationId(localId);
        setConversations(prev => [updatedConvo, ...prev.filter(c => c.id !== localId && c.id !== "new")]);
        saveLocalConvos([updatedConvo]);
      }
    } catch {
      setMessages([...baseMessages, { raw: "Echo: Connexion au serveur impossible." }]);
    } finally {
      setTimeout(() => setEchoState("idle"), 5000);
    }
  };

  const lancerDictation = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { alert("Speech recognition non supportée."); return; }
    const r = new SR();
    r.lang = fr ? "fr-FR" : "en-US";
    r.onstart = () => setIsListening(true);
    r.onend = () => setIsListening(false);
    r.onerror = () => setIsListening(false);
    r.onresult = (e: any) => setInput(p => p + (p ? " " : "") + e.results[0][0].transcript);
    r.start();
  };

  // Auth Handlers
  const handleGoogleAuth = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/chat` },
    });
  };

  const handleMicrosoftAuth = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "azure",
      options: { redirectTo: `${window.location.origin}/chat` },
    });
  };

  const handleEmailAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);
    setAuthLoading(true);

    if (authEmailMode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email: authEmail.trim(),
        password: authPassword,
      });
      if (error) setAuthError(error.message);
      else setShowSignInModal(false);
    } else {
      const { data, error } = await supabase.auth.signUp({
        email: authEmail.trim(),
        password: authPassword,
        options: { emailRedirectTo: `${window.location.origin}/chat` },
      });
      if (error) setAuthError(error.message);
      else if (data?.user && (!data.user.identities || data.user.identities.length === 0)) {
        setAuthError(fr ? "Compte existant." : "Account already exists.");
      } else {
        setAuthSuccess(fr ? "Vérifiez votre boîte mail !" : "Check your inbox!");
      }
    }
    setAuthLoading(false);
  };

  const isPaidTier = currentUserTier && currentUserTier !== "free" && currentUserTier !== "connected_free";

  return (
    <main className="h-screen w-screen bg-[#0f0f0f] text-zinc-100 font-sans selection:bg-cyan-500/20 relative overflow-hidden flex flex-col">

      {/* HEADER */}
      <header className="bg-[#0f0f0f] sticky top-0 z-40 shrink-0">
        <div className="max-w-[1600px] mx-auto px-6 py-3 flex justify-between items-center relative">
          
          <div className="flex items-center gap-6">
            <Link href="/outil" className="text-sm font-mono font-black tracking-[0.25em] text-white uppercase">
              ECHOBOOKS
            </Link>

            <Link
              href="/outil"
              className="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all hover:scale-105 active:scale-95"
            >
              <span>⚡</span>
              <span>{fr ? "RETOUR AUX OUTILS" : "BACK TO TOOLS"}</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4 text-xs font-mono relative">
            <div className="flex rounded-lg overflow-hidden font-mono text-[10px] bg-zinc-900">
              {(["CAD", "USD", "EUR"] as Currency[]).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 font-bold transition-colors ${currency === c ? "bg-zinc-100 text-zinc-950" : "text-zinc-400 hover:text-white"}`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* QUOTA COMPTEUR */}
            <div 
              onClick={() => !isPaidTier && setShowPremiumModal(true)} 
              className="cursor-pointer flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-zinc-900 text-white shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] transition-all"
            >
              <span className="text-[10px] text-zinc-400 font-bold uppercase">{fr ? "Messages :" : "Messages:"}</span>
              <span className={`font-bold font-mono ${availableQuota === 0 ? "text-red-400" : "text-cyan-400"}`}>
                {isPaidTier ? "∞ ILLIMITÉ" : `${availableQuota}/${MAX_FREE_CREDITS} ${fr ? "disponibles" : "available"}`}
              </span>
              {!isPaidTier && (
                <span className="text-[9px] bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-sm animate-pulse">
                  ★ ILLIMITÉ ({PRICES[currency].symbol}{PRICES[currency].amount})
                </span>
              )}
            </div>

            <div className="flex rounded-lg overflow-hidden font-mono text-[10px]">
              <button onClick={() => setLang("fr")} className={`px-2 py-1 ${fr ? "bg-zinc-800 text-white font-bold" : "text-zinc-500 hover:text-zinc-300"}`}>FR</button>
              <button onClick={() => setLang("en")} className={`px-2 py-1 ${!fr ? "bg-zinc-800 text-white font-bold" : "text-zinc-500 hover:text-zinc-300"}`}>EN</button>
            </div>

            {userId ? (
              <button
                onClick={() => supabase.auth.signOut()}
                className="text-[11px] text-red-500 hover:text-red-400 transition-colors uppercase font-bold"
              >
                [ {fr ? "Déconnexion" : "Sign Out"} ]
              </button>
            ) : (
              <button
                onClick={() => setShowSignInModal(true)}
                className="px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-all text-xs font-bold shadow-sm"
              >
                {fr ? "Se connecter" : "Sign in"}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* LAYOUT PRINCIPAL */}
      <div className="flex-1 flex overflow-hidden min-h-0 relative bg-[#0f0f0f]">

        {/* 1. PANNEAU CONVERSATIONS GAUCHE */}
        {isConvoPanelOpen ? (
          <div className="w-64 bg-[#0f0f0f] flex flex-col shrink-0 h-full">
            <div className="p-3 flex items-center justify-between">
              <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 font-bold">
                {fr ? "CONVERSATIONS" : "CONVERSATIONS"}
              </span>
              <button onClick={() => setIsConvoPanelOpen(false)} className="text-zinc-500 hover:text-white text-xs p-1">◂</button>
            </div>

            <button
              onClick={() => {
                setActiveConversationId("new");
                setMessages([]);
              }}
              className="m-3 p-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-mono font-bold transition-all text-center shadow-[0_0_12px_rgba(6,182,212,0.2)] cursor-pointer"
            >
              + {fr ? "Nouvelle conversation" : "New conversation"}
            </button>

            <div className="flex-1 overflow-y-auto px-2 space-y-1 scrollbar-none">
              {conversations.map(c => {
                const isActive = activeConversationId === c.id;
                const isEditing = editingConvoId === c.id;

                if (isEditing) {
                  return (
                    <div
                      key={c.id}
                      className="p-1.5 rounded-xl bg-zinc-900 border border-cyan-500/50 flex items-center gap-1 shadow-sm"
                      onClick={e => e.stopPropagation()}
                    >
                      <input
                        type="text"
                        value={editingTitle}
                        onChange={e => setEditingTitle(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === "Enter") handleSaveRename(c.id);
                          if (e.key === "Escape") handleCancelRename();
                        }}
                        autoFocus
                        className="flex-1 bg-transparent px-1.5 py-0.5 text-xs font-mono text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveRename(c.id)}
                        className="px-1.5 py-0.5 rounded bg-cyan-600 hover:bg-cyan-500 text-[11px] font-bold text-white transition-colors"
                        title={fr ? "Enregistrer" : "Save"}
                      >
                        ✓
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelRename}
                        className="px-1.5 py-0.5 rounded bg-zinc-800 hover:bg-zinc-700 text-[11px] text-zinc-400 hover:text-white transition-colors"
                        title={fr ? "Annuler" : "Cancel"}
                      >
                        ✕
                      </button>
                    </div>
                  );
                }

                return (
                  <div
                    key={c.id}
                    onClick={() => {
                      setActiveConversationId(c.id);
                      setMessages(deserializeMsgs(c.messages));
                    }}
                    className={`group relative p-2.5 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                      isActive ? "bg-cyan-950/40 text-cyan-300 border border-cyan-500/20" : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                    }`}
                  >
                    <span className="truncate flex-1" title={c.title}>
                      {c.title}
                    </span>
                    <button
                      type="button"
                      onClick={e => handleStartRename(e, c)}
                      className="opacity-0 group-hover:opacity-100 hover:text-cyan-300 text-zinc-500 text-[11px] p-1 rounded transition-opacity shrink-0"
                      title={fr ? "Renommer" : "Rename"}
                    >
                      ✏️
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsConvoPanelOpen(true)}
            className="w-8 bg-[#0f0f0f] flex items-center justify-center text-zinc-500 hover:text-white transition-colors h-full shrink-0 cursor-pointer"
          >
            ▸
          </button>
        )}

        {/* 2. ZONE CENTRALE (MESSAGES + SAISIE) */}
        <section className="flex-1 flex flex-col min-w-0 bg-[#0f0f0f] relative h-full overflow-hidden">
          
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-none">
            <div className="max-w-3xl w-full mx-auto flex flex-col space-y-6">
              
              {messages.length === 0 && (
                <div className="h-64 flex flex-col items-center justify-center gap-3 text-center my-auto">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-950/20 flex items-center justify-center text-cyan-400 font-mono text-xl">
                    ✦
                  </div>
                  <p className="text-xs font-mono text-zinc-500 italic">
                    {fr ? "Posez votre question ou déposez une image à analyser..." : "Ask your question or upload an image..."}
                  </p>
                </div>
              )}

              {messages.map((msg, index) => {
                const isEcho = /^Echo\s*:/i.test(msg.raw);
                const isUser = /^(You|Toi)\s*:/i.test(msg.raw);
                const cleanText = msg.raw.replace(/^(Echo|You|Toi):\s*/i, "");

                if (isEcho) return (
                  <div key={index} className="flex gap-4 items-start w-full">
                    <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
                      <img src="/echo3.png" alt="Echo" className="w-full h-full object-cover rounded-full" />
                    </div>
                    <div className="bg-zinc-900/60 rounded-3xl p-5 space-y-2 flex-1 shadow-md">
                      <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">ECHO IA</div>
                      <div className="text-zinc-200 leading-relaxed font-sans whitespace-pre-wrap" style={{ fontSize: chatFontSize }}>
                        {cleanText}
                      </div>
                    </div>
                  </div>
                );

                if (isUser) {
                  const isWorldDebrief = cleanText.includes("[CONTEXTE DE L'EXPÉRIENCE WORLD]");
                  return (
                    <div key={index} className="flex justify-end w-full ml-auto">
                      <div className="bg-cyan-950/30 border border-cyan-500/20 rounded-3xl p-5 space-y-2 max-w-2xl">
                        {msg.imageB64 && (
                          <img src={msg.imageB64} alt="Upload" className="max-w-xs max-h-60 rounded-2xl object-cover mb-2" />
                        )}
                        {isWorldDebrief ? (
                          <div className="space-y-2">
                            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-900/60 text-cyan-300 text-[10px] font-mono font-bold uppercase">
                              🌍 Débat WORLD importé avec succès
                            </div>
                            <p className="text-cyan-100 font-medium">
                              {cleanText.split("\n\n[CONTEXTE")[0]}
                            </p>
                            <details className="text-xs text-zinc-400 font-mono bg-zinc-900/80 rounded-xl p-3 border border-zinc-800 cursor-pointer">
                              <summary className="text-cyan-400 hover:text-cyan-300 font-bold select-none">
                                📋 Voir la transcription du débat transmise à l'IA
                              </summary>
                              <div className="mt-2 text-zinc-300 whitespace-pre-wrap text-[11px] leading-relaxed max-h-60 overflow-y-auto pt-2 border-t border-zinc-800">
                                {cleanText}
                              </div>
                            </details>
                          </div>
                        ) : (
                          <div className="text-cyan-100 leading-relaxed font-sans whitespace-pre-wrap" style={{ fontSize: chatFontSize - 1 }}>
                            {cleanText}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                return null;
              })}
              <div ref={bottomRef} />
            </div>
          </div>

          {/* ZONE DE SAISIE */}
          <div className="p-4 bg-[#0f0f0f] shrink-0">
            <div className="max-w-3xl mx-auto space-y-3">
              
              {selectedImage && (
                <div className="flex items-center gap-3 bg-cyan-950/30 rounded-2xl p-2.5 max-w-md">
                  <img src={selectedImage} alt="Preview" className="w-10 h-10 rounded-xl object-cover" />
                  <span className="text-xs font-mono text-cyan-300 truncate flex-1">{selectedImageName}</span>
                  <button onClick={() => { setSelectedImage(null); setSelectedImageName(""); }} className="text-zinc-500 hover:text-red-400 text-xs font-bold px-2">✕</button>
                </div>
              )}

              <textarea
                ref={textareaRef}
                value={input}
                onFocus={triggerApiWarmup}
                onMouseEnter={triggerApiWarmup}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={t?.chat?.placeholder || (fr ? "Écrivez votre message..." : "Type a message...")}
                style={{ height: inputHeight, minHeight: 44 }}
                className="w-full bg-zinc-900/60 focus:bg-zinc-900 focus:outline-none rounded-2xl p-4 text-sm font-mono text-zinc-100 resize-y transition-all leading-relaxed placeholder:text-zinc-600"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-1 min-w-[280px]">
                  <input ref={imageInputRef} type="file" accept="image/*" onChange={handleImageSelection} className="hidden" />
                  <button
                    type="button"
                    onClick={() => imageInputRef.current?.click()}
                    className={`px-4 py-3 rounded-xl font-mono font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                      selectedImage
                        ? "bg-emerald-950/40 text-emerald-400"
                        : "bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <span>🖼️</span>
                    <span>{selectedImage ? (fr ? "Image Chargée" : "Image Ready") : (fr ? "Analyse Image" : "Analyze Image")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={lancerDictation}
                    className={`px-4 py-3 rounded-xl font-mono font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                      isListening ? "bg-red-600 text-white animate-pulse" : "bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                    }`}
                  >
                    🎤 {fr ? "Parler" : "Speak"}
                  </button>

                  <button
                    type="button"
                    onClick={sendMessage}
                    className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-mono font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
                  >
                    {t?.chat?.send || (fr ? "Envoyer" : "Send")}
                  </button>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={decreaseFontSize}
                    className="w-10 h-10 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    A-
                  </button>
                  <button
                    type="button"
                    onClick={increaseFontSize}
                    className="w-10 h-10 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    A+
                  </button>
                  <button
                    type="button"
                    onClick={shrinkInput}
                    title={fr ? "Réduire la hauteur" : "Shrink input"}
                    className="w-10 h-10 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    ➖
                  </button>
                  <button
                    type="button"
                    onClick={resetInput}
                    title={fr ? "Réinitialiser" : "Reset input"}
                    className="w-10 h-10 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-400 hover:text-white font-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    ↺
                  </button>
                </div>
              </div>

            </div>
          </div>

        </section>

        {/* 3. PANNEAU MODES D'ANALYSE DROIT */}
        <div className="w-64 bg-[#0f0f0f] p-4 shrink-0 flex flex-col space-y-3 h-full overflow-hidden">
          <div className="text-[10px] font-mono font-black text-zinc-500 uppercase tracking-widest pb-2">
            MODES D'ANALYSE
          </div>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-none">
            {buttonsOrder.map(id => {
              const isSelected = selectedButtons.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => handleButtonClick(id)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-mono font-bold text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-cyan-500 text-zinc-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                      : "bg-zinc-900/60 text-zinc-400 hover:text-white hover:bg-zinc-800/80"
                  }`}
                >
                  {fr ? buttonsLabels[id].fr : buttonsLabels[id].en}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* MODALE CONNEXION */}
      {showSignInModal && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setShowSignInModal(false)}>
          <div className="bg-zinc-950 rounded-3xl p-6 w-full max-w-sm shadow-2xl border border-zinc-800" onClick={e => e.stopPropagation()}>
            <div className="text-center mb-5">
              <div className="text-3xl mb-2">🔐</div>
              <h3 className="font-bold text-base text-white">{fr ? "Connexion" : "Sign in"}</h3>
            </div>
            
            <div className="flex flex-col gap-2 mb-4">
              <button onClick={handleGoogleAuth} className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-zinc-800 bg-zinc-900 text-sm font-semibold text-zinc-200 hover:bg-zinc-800 transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.63z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.18 2.18 5.94l3.66 2.84c.87-2.6 3.3-4.4 6.16-4.4z" fill="#EA4335"/></svg>
                Google
              </button>
              <button onClick={handleMicrosoftAuth} className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors">
                <svg width="16" height="16" viewBox="0 0 23 23" fill="none"><path d="M0 0H11V11H0V0Z" fill="#F25022"/><path d="M12 0H23V11H12V0Z" fill="#7FBA00"/><path d="M0 12H11V23H0V12Z" fill="#00A4EF"/><path d="M12 12H23V23H12V12Z" fill="#FFB900"/></svg>
                Microsoft
              </button>
            </div>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-800"/></div>
              <div className="relative flex justify-center"><span className="bg-zinc-950 px-2 text-xs text-zinc-500">{fr ? "ou par email" : "or by email"}</span></div>
            </div>

            <form onSubmit={handleEmailAuthSubmit} className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder={fr ? "ton@email.com" : "your@email.com"} 
                value={authEmail} 
                onChange={e => setAuthEmail(e.target.value)} 
                required
                className="w-full border border-zinc-800 rounded-xl px-3 py-2 text-sm bg-zinc-900 text-white outline-none focus:border-cyan-500" 
              />
              <input 
                type="password" 
                placeholder="••••••••" 
                value={authPassword} 
                onChange={e => setAuthPassword(e.target.value)} 
                required
                className="w-full border border-zinc-800 rounded-xl px-3 py-2 text-sm bg-zinc-900 text-white outline-none focus:border-cyan-500" 
              />
              {authError && <p className="text-xs text-red-400">{authError}</p>}
              {authSuccess && <p className="text-xs text-emerald-400">{authSuccess}</p>}
              <button 
                type="submit" 
                disabled={authLoading} 
                className="w-full py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-sm transition-colors disabled:opacity-50"
              >
                {authLoading ? "…" : authEmailMode === "signin" ? (fr ? "Se connecter" : "Sign in") : (fr ? "Créer un compte" : "Create account")}
              </button>
            </form>

            <button 
              onClick={() => { setAuthEmailMode(m => m === "signin" ? "signup" : "signin"); setAuthError(null); setAuthSuccess(null); }}
              className="w-full mt-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors underline underline-offset-2"
            >
              {authEmailMode === "signin" ? (fr ? "Pas de compte ? Créer" : "No account? Create one") : (fr ? "Déjà un compte ?" : "Already have an account?")}
            </button>
          </div>
        </div>
      )}

      {/* MODALE PREMIUM */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-[99999] p-6 backdrop-blur-md">
          <div className="bg-zinc-950 border border-amber-500/50 rounded-3xl p-8 max-w-md w-full shadow-2xl text-zinc-100 text-center relative">
            <button type="button" onClick={() => setShowPremiumModal(false)} className="absolute top-4 right-4 text-zinc-500 hover:text-white text-sm p-1 cursor-pointer">✕</button>

            <div className="text-4xl mb-3">⚡</div>
            <h2 className="text-lg font-black text-white uppercase font-mono mb-1">
              {fr ? "Quota de 20 Messages Atteint" : "20-Message Limit Reached"}
            </h2>
            <p className="text-xs text-zinc-400 mb-4 font-sans">
              {fr
                ? `Prochain crédit dans environ ${formatRegenTime(nextRegenIn)}. Ou débloquez l'accès illimité dès maintenant.`
                : `Next credit in about ${formatRegenTime(nextRegenIn)}. Or unlock unlimited access now.`}
            </p>

            <div className="flex justify-center gap-2 mb-4 font-mono text-xs">
              {(["CAD", "USD", "EUR"] as Currency[]).map((c) => (
                <button
                  key={c}
                  onClick={() => setCurrency(c)}
                  className={`px-3 py-1 rounded-lg font-bold border transition-all ${
                    currency === c ? "bg-amber-500 text-zinc-950 border-amber-400" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white"
                  }`}
                >
                  {c} ({PRICES[c].symbol})
                </button>
              ))}
            </div>

            <div className="bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/40 rounded-2xl p-5 mb-6 text-left space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-amber-400 font-bold text-xs font-mono uppercase">★ ECHOAI PREMIUM</span>
                <span className="text-white font-black text-sm font-mono">
                  {PRICES[currency].symbol}{PRICES[currency].amount}/{fr ? "mois" : "mo"}
                </span>
              </div>
              <ul className="text-zinc-300 text-xs space-y-2 font-mono">
                <li className="flex items-center gap-2 text-emerald-400">✓ <strong>Accès Illimité</strong> à tous les outils EchoBooks</li>
                <li className="flex items-center gap-2 text-emerald-400">✓ Réponses prioritaires ultra-rapides</li>
              </ul>
            </div>

            <button
              onClick={async () => {
                if (!userId) { setShowPremiumModal(false); setShowSignInModal(true); return; }
                try {
                  const res = await fetch("/api/stripe/create-checkout", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ plan: "world_advantage", currency: currency.toUpperCase(), userId, userEmail: user?.email }),
                  });
                  const data = await res.json();
                  if (data.url) window.location.href = data.url;
                } catch { alert("Erreur Stripe."); }
              }}
              className="w-full py-4 rounded-2xl font-black text-xs uppercase tracking-wider text-black bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 shadow-[0_0_25px_rgba(245,158,11,0.3)] cursor-pointer"
            >
              {fr ? `Activer EchoBooks Premium (${PRICES[currency].symbol}${PRICES[currency].amount}/mois)` : `Activate EchoBooks Premium (${PRICES[currency].symbol}${PRICES[currency].amount}/mo)`}
            </button>
          </div>
        </div>
      )}

    </main>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center text-cyan-400 font-mono text-xs">Initialisation du Chat...</div>}>
      <ChatContent />
    </Suspense>
  );
}