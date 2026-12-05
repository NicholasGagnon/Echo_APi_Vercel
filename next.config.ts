import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Renommage Spotted Entreprise -> EMPIRE BUSINESS (Kelsie, 5 dec. 06:46).
     La route en ligne est /EMPIREBUSINESS/ en MAJUSCULES : le dossier est
     reste en capitales sur le disque Windows, et Vercel est sensible a la
     casse.
     UNE SEULE redirection : les anciennes adresses /spottedentreprise/*
     (dont les 22 liens des publications Facebook) vers /EMPIREBUSINESS/*.
     NE PAS ajouter de regle /empirebusiness/* (minuscules) -> /EMPIREBUSINESS/*
     : Next.js compare les redirections SANS tenir compte de la casse, donc
     /EMPIREBUSINESS/* correspondrait a la regle minuscules et se redirigerait
     vers elle-meme en BOUCLE INFINIE (constate le 5 dec. 07:52, 50 x 308).
     Les liens internes des pages sont deja en /EMPIREBUSINESS/ majuscules. */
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
