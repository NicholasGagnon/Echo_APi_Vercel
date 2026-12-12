import React, { Suspense } from "react";
import { CATALOGUE_LIVRES } from "./data/books";
import LibrairieClient from "./components/LibrairieClient";

export default function LibrairiePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "EchoBooks | La Librairie d'Auteur de Nicholas Gagnon",
    description:
      "Catalogue officiel des romans, thrillers psychologiques, dark romances et livres de science-fiction de Nicholas Gagnon en français et en anglais.",
    url: "https://echosai.ca",
    author: {
      "@type": "Person",
      name: "Nicholas Gagnon",
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: CATALOGUE_LIVRES.length,
      itemListElement: CATALOGUE_LIVRES.map((book, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Book",
          name: book.titre,
          author: {
            "@type": "Person",
            name: book.auteur,
          },
          genre: book.categorie,
          inLanguage: book.langue,
          numberOfPages: book.pages,
          bookFormat: "https://schema.org/EBook",
          image: `https://echosai.ca${encodeURI(book.imageCouverture)}`,
          url: `https://echosai.ca/livres/${book.slug}`,
          description: book.description,
          keywords: book.themes.join(", "),
          offers: {
            "@type": "Offer",
            price: "2.50",
            priceCurrency: "CAD",
            availability: "https://schema.org/InStock",
            url: `https://echosai.ca/livres/${book.slug}`,
          },
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Suspense
        fallback={
          <div className="min-h-screen bg-black flex items-center justify-center text-cyan-400 font-mono text-xs">
            Chargement de la Librairie...
          </div>
        }
      >
        <LibrairieClient books={CATALOGUE_LIVRES} />
      </Suspense>
    </>
  );
}