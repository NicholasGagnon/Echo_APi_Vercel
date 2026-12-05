import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Renommage Spotted Entreprise -> EMPIRE BUSINESS (Kelsie, 5 dec. 06:46).
     La route en ligne est /EMPIREBUSINESS/ en MAJUSCULES : le dossier est
     reste en capitales sur le disque Windows, et Vercel est sensible a la
     casse (les liens minuscules donnaient 404). Les anciennes adresses
     /spottedentreprise/* et /empirebusiness/* (minuscules) redirigent ici. */
  async redirects() {
    return [
      {
        source: "/spottedentreprise/:path*",
        destination: "/EMPIREBUSINESS/:path*",
        permanent: true,
      },
      {
        source: "/empirebusiness/:path*",
        destination: "/EMPIREBUSINESS/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
