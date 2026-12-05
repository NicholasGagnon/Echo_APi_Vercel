import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Redirection du renommage Spotted Entreprise -> EMPIRE BUSINESS
     (Kelsie, 5 dec. 06:46) : les anciens liens /spottedentreprise/*
     (dont les 22 liens des publications Facebook) restent valides.
     CORRECTION Carte, 5 dec. ~07:15 : la destination DOIT etre en
     MAJUSCULES /EMPIREBUSINESS/* — le dossier dans app/ s'appelle
     EMPIREBUSINESS (pas empirebusiness), et l'hebergeur est sensible
     a la casse : la version minuscule donnait 404 sur tous les
     articles apres le push du 5 dec. Les liens internes des pages
     utilisent deja /EMPIREBUSINESS/*. */
  async redirects() {
    return [
      {
        source: "/spottedentreprise/:path*",
        destination: "/EMPIREBUSINESS/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
