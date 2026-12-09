/*
  MaggieAccount — connexion au compte (Supabase), reprise de la page
  d'accueil (LibrairieClient). AUCUN abonnement : pas de Premium,
  pas de « Abonnement Illimité », pas de Stripe — annulé par Kelsie
  le 9 déc. 2026 (« pour l'abonnement seulement »).
*/
"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function MaggieAccount() {
  const [user, setUser] = useState<any>(null);
  const [showSignInModal, setShowSignInModal] = useState<boolean>(false);
  const [showSignUpModal, setShowSignUpModal] = useState<boolean>(false);
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [signInError, setSignInError] = useState<string | null>(null);
  const [signInSuccess, setSignInSuccess] = useState<string | null>(null);
  const [signUpError, setSignUpError] = useState<string | null>(null);
  const [signUpSuccess, setSignUpSuccess] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
      if (session) {
        setShowSignInModal(false);
        setShowSignUpModal(false);
        clearAuthInputs();
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const clearAuthInputs = () => {
    setAuthEmail("");
    setAuthPassword("");
    setSignInError(null);
    setSignInSuccess(null);
    setSignUpError(null);
    setSignUpSuccess(null);
  };

  const handleGoogleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/maggie` },
    });
  };

  const handleEmailSignIn = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSignInError(null);
    setSignInSuccess(null);
    if (!authEmail.trim() || !authPassword.trim()) {
      setSignInError("Veuillez entrer vos identifiants.");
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

  const handleEmailSignUp = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSignUpError(null);
    setSignUpSuccess(null);
    if (!authEmail.trim() || !authPassword.trim()) {
      setSignUpError("Veuillez entrer un courriel et un mot de passe.");
      return;
    }
    if (authPassword.trim().length < 6) {
      setSignUpError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    const { error } = await supabase.auth.signUp({
      email: authEmail.trim(),
      password: authPassword,
    });
    if (error) {
      setSignUpError(error.message);
    } else {
      setSignUpSuccess(
        "Compte créé ! Vérifiez votre courriel pour confirmer votre compte."
      );
      clearAuthInputs();
    }
  };

  const handleForgotPassword = async () => {
    setSignInError(null);
    setSignInSuccess(null);
    if (!authEmail.trim()) {
      setSignInError("Veuillez entrer votre courriel d'abord.");
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(
      authEmail.trim(),
      { redirectTo: `${window.location.origin}/maggie` }
    );
    if (error) {
      setSignInError(error.message);
    } else {
      setSignInSuccess(
        "Courriel de réinitialisation envoyé — vérifiez votre boîte de réception."
      );
    }
  };

  return (
    <div>
      {user ? (
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-600 bg-zinc-100 px-3 py-2 rounded-xl border border-zinc-200 font-mono font-bold">
            🟢 {user.email}
          </span>
          <button
            onClick={() => supabase.auth.signOut()}
            className="text-xs text-red-600 hover:text-red-700 font-black uppercase tracking-wider cursor-pointer"
          >
            [ Déconnexion ]
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              clearAuthInputs();
              setShowSignInModal(true);
            }}
            className="px-5 py-2.5 border-2 border-zinc-900 text-zinc-900 rounded-xl hover:bg-zinc-900 hover:text-white transition-all font-black text-xs uppercase tracking-wider shadow-sm cursor-pointer"
          >
            Se connecter
          </button>
          <button
            onClick={() => {
              clearAuthInputs();
              setShowSignUpModal(true);
            }}
            className="px-5 py-2.5 bg-[#E8112D] text-white rounded-xl hover:bg-red-700 transition-all font-black text-xs uppercase tracking-wider shadow-sm cursor-pointer"
          >
            Créer un compte
          </button>
        </div>
      )}

      {/* MODALE CONNEXION */}
      {showSignInModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-zinc-950 rounded-2xl p-6 sm:p-8 w-full max-w-md space-y-5 border border-zinc-800">
            <h3 className="text-xl font-extrabold text-white">Se connecter</h3>
            <button
              onClick={handleGoogleSignIn}
              className="w-full bg-white hover:bg-zinc-100 text-zinc-900 font-bold py-3 rounded-2xl text-sm cursor-pointer"
            >
              Continuer avec Google
            </button>
            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                  Courriel
                </label>
                <input
                  type="email"
                  placeholder="vous@exemple.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                  Mot de passe
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>
              {signInError && (
                <p className="text-red-400 text-sm">{signInError}</p>
              )}
              {signInSuccess && (
                <p className="text-green-400 text-sm">{signInSuccess}</p>
              )}
              <button
                type="submit"
                className="w-full bg-[#E8112D] hover:bg-red-700 text-white font-black py-4 rounded-2xl text-sm uppercase tracking-wider transition-all cursor-pointer"
              >
                Se connecter
              </button>
            </form>
            <div className="flex justify-between text-xs">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-zinc-400 underline cursor-pointer"
              >
                Mot de passe oublié ?
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSignInModal(false);
                  clearAuthInputs();
                  setShowSignUpModal(true);
                }}
                className="text-cyan-400 underline font-bold cursor-pointer"
              >
                Créer un compte
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowSignInModal(false);
                clearAuthInputs();
              }}
              className="w-full text-zinc-500 text-xs underline cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {/* MODALE INSCRIPTION */}
      {showSignUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-zinc-950 rounded-2xl p-6 sm:p-8 w-full max-w-md space-y-5 border border-zinc-800">
            <h3 className="text-xl font-extrabold text-white">
              Créer un compte
            </h3>
            <button
              onClick={handleGoogleSignIn}
              className="w-full bg-white hover:bg-zinc-100 text-zinc-900 font-bold py-3 rounded-2xl text-sm cursor-pointer"
            >
              Continuer avec Google
            </button>
            <form onSubmit={handleEmailSignUp} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                  Courriel
                </label>
                <input
                  type="email"
                  placeholder="vous@exemple.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1.5 font-bold">
                  Mot de passe (minimum 6 caractères)
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-400 text-white"
                />
              </div>
              {signUpError && (
                <p className="text-red-400 text-sm">{signUpError}</p>
              )}
              {signUpSuccess && (
                <p className="text-green-400 text-sm">{signUpSuccess}</p>
              )}
              <button
                type="submit"
                className="w-full bg-[#E8112D] hover:bg-red-700 text-white font-black py-4 rounded-2xl text-sm uppercase tracking-wider transition-all cursor-pointer"
              >
                Créer mon compte
              </button>
            </form>
            <p className="text-center text-zinc-400 text-xs pt-2">
              Déjà un compte ?{" "}
              <button
                type="button"
                onClick={() => {
                  setShowSignUpModal(false);
                  clearAuthInputs();
                  setShowSignInModal(true);
                }}
                className="text-cyan-400 underline font-bold cursor-pointer"
              >
                Se connecter
              </button>
            </p>
            <button
              type="button"
              onClick={() => {
                setShowSignUpModal(false);
                clearAuthInputs();
              }}
              className="w-full text-zinc-500 text-xs underline cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
