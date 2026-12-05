import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Redirection du renommage Spotted Entreprise -> EMPIRE BUSINESS
     (Kelsie, 5 dec. 06:46) : les anciens liens /spottedentreprise/*
     (dont les 22 liens des publications Facebook) restent valides. */
  async redirects() {
    return [
      {
        source: "/spottedentreprise/:path*",
        destination: "/empirebusiness/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
