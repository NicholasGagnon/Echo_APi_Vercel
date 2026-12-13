import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "../context/AppContext";
import PromoPopup from "./components/PromoPopup"; 
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://echosai.ca"),
  title: "EchoBooks | La Librairie d'Auteur - Romans, Thrillers & IA",
  description:
    "Découvrez les romans, thrillers psychologiques et œuvres sur la conscience artificielle de Nicholas Gagnon. Lecture intégrale en ligne et téléchargement d'EPUB.",
  
  verification: {
    pinterest: "b8c6e3722e58cd63a982307875f72ea7",
  },

  openGraph: {
    title: "EchoBooks | La Librairie d'Auteur - Romans & Thrillers",
    description:
      "Plongez dans les romans, sagas et thrillers de Nicholas Gagnon au format EPUB. Extrait gratuit en ligne et achat immédiat.",
    url: "https://echosai.ca",
    siteName: "EchoBooks Librairie",
    images: [
      {
        url: "https://echosai.ca/jojo.png",
        width: 1200,
        height: 630,
        alt: "La Librairie d'Auteur EchoBooks",
      },
    ],
    locale: "fr_CA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "EchoBooks | La Librairie d'Auteur",
    description:
      "Romans, thrillers psychologiques et récits sur l'IA par Nicholas Gagnon.",
    images: ["https://echosai.ca/jojo.png"],
  },

  keywords: [
    "EchoBooks", "Librairie d'auteur", "Nicholas Gagnon", "La Proposition", "Le Sang du Fauve", 
    "Les Enfants Rois", "L'enfant intouchable", "thriller psychologique", "roman policier", 
    "livre EPUB", "science-fiction", "intelligence artificielle", "lecture en ligne"
  ]
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Ezoic — scripts de confidentialité (avant le script header Ezoic).
            En <Script> (next/script) : les <script> bruts dans le layout
            cassent l'hydratation React (data-cfasync="false" vs null) et ne
            s'exécutent pas côté client (erreurs Next.js 16.2.6, 10 déc. 2026). */}
        <Script
          data-cfasync="false"
          src="https://cmp.gatekeeperconsent.com/min.js"
          strategy="beforeInteractive"
        />
        <Script
          data-cfasync="false"
          src="https://the.gatekeeperconsent.com/cmp.min.js"
          strategy="beforeInteractive"
        />
        {/* Ezoic — header script */}
        <Script
          data-cfasync="false"
          src="//www.ezojs.com/ezoic/sa.min.js"
          strategy="beforeInteractive"
        />
        <Script
          id="ezstandalone-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "window.ezstandalone = window.ezstandalone || {}; ezstandalone.cmd = ezstandalone.cmd || [];",
          }}
        />
        <Script
          src="//ezoicanalytics.com/analytics.js"
          strategy="afterInteractive"
        />
        {/* Google AdSense */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7747385867073475"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>

      <body className="min-h-full flex flex-col bg-white dark:bg-black text-black dark:text-white transition-colors duration-200">
        
        {/* Pixel de suivi X (Twitter) */}
        <Script
          id="x-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
              },s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
              a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
              twq('config','rhzsa');
            `,
          }}
        />

        {/* En-tête EMPIRE BUSINESS RETIRÉ du layout global le 5 déc. 07:21
            (Kelsie : pas sur la page d'auteur / Librairie). Il est maintenant
            dans app/EMPIREBUSINESS/layout.tsx (pages EMPIRE BUSINESS seulement).
            Le portfolio a son propre logo dans son hero. */}
        {/* Un seul Provider global propre pour l'état de l'application */}
        <AppProvider>
          {children}
          <PromoPopup />
        </AppProvider>

        {/* 📊 Suivi d'audience Vercel */}
        <Analytics />

      </body>
    </html>
  );
}