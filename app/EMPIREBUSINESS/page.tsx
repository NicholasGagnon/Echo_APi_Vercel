/*
  INDEX — /empirebusiness/
  Page d'accueil de la section EMPIRE BUSINESS (anciennement
  /spottedentreprise/) : meme contenu que /empirebusiness/presentation.
  (Kelsie, 5 dec. 06:46 — la section prend le nouveau nom.)
  L'ancien chemin /spottedentreprise/* redirige vers /empirebusiness/*
  (voir next.config.ts) : les liens des publications Facebook restent bons.
*/
import PresentationPage from "./presentation/page";

export default function EmpireBusinessPage() {
  return <PresentationPage />;
}
