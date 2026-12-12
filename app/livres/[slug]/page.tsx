import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { CATALOGUE_LIVRES } from "../../data/books";
import BookDetailClient from "./BookDetailClient";

export async function generateStaticParams() {
  return CATALOGUE_LIVRES.map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = CATALOGUE_LIVRES.find((b) => b.slug === slug);

  if (!book) {
    return {
      title: "Livre introuvable | EchoBooks",
    };
  }

  const description = book.description.slice(0, 160).replace(/\s+/g, " ").trim();

  return {
    title: `${book.titre} — ${book.auteur} | EchoBooks Librairie`,
    description,
    keywords: [book.titre, book.auteur, book.categorie, ...book.themes],
    alternates: {
      canonical: `https://echosai.ca/livres/${book.slug}`,
    },
    openGraph: {
      title: `${book.titre} par ${book.auteur}`,
      description,
      url: `https://echosai.ca/livres/${book.slug}`,
      type: "book",
      images: [
        {
          url: `https://echosai.ca${encodeURI(book.imageCouverture)}`,
          alt: book.titre,
        },
      ],
    },
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = CATALOGUE_LIVRES.find((b) => b.slug === slug);

  if (!book) {
    notFound();
  }

  const recommendedBooks = CATALOGUE_LIVRES.filter(
    (b) => b.langue === book.langue && b.id !== book.id
  ).slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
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
      priceCurrency: book.langue === "fr" ? "CAD" : "USD",
      availability: "https://schema.org/InStock",
      url: `https://echosai.ca/livres/${book.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BookDetailClient
        book={book}
        recommendedBooks={recommendedBooks}
        totalBooksCount={CATALOGUE_LIVRES.filter((b) => b.langue === book.langue).length}
      />
    </>
  );
}