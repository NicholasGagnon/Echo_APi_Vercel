/*
  Portfolio EchoArt pour Posterlounge (17-18 dec. 2026)
  Page : /portfolio-posterlounge — URL : https://echosai.ca/portfolio-posterlounge
  But : lien portfolio a envoyer a artist@posterlounge.ie (programme artiste,
  reponse sous 14 jours). Page en anglais, axe wall art : posters, canvas,
  acrylic, aluminium. Images web dans public/portfolio-posterlounge/ ;
  originaux 4000x5600 / 3500x4200 jamais servis tels quels.
*/
import React from "react";

export const metadata = {
  title: "EchoArt — Wall Art Portfolio by Nicholas Gagnon",
  description:
    "Luminous, high-definition illustrations for posters, canvas and fine art prints by Nicholas Gagnon (EchoArt), Quebec, Canada. Immersive wild nature, nocturnal atmospheres and joyful animal scenes, prepared at 4000x5600, 300 DPI.",
  openGraph: {
    title: "EchoArt — Wall Art Portfolio by Nicholas Gagnon",
    description:
      "High-definition wall art illustrations: wild nature, nocturnal atmospheres, joyful animals. By Nicholas Gagnon (EchoArt), Quebec, Canada.",
    url: "https://echosai.ca/portfolio-posterlounge",
    siteName: "EchoBooks",
    images: [
      {
        url: "https://echosai.ca/portfolio-posterlounge/boreal-owl-moon.jpg",
        width: 1000,
        height: 1400,
        alt: "Snowy Owl Under Northern Lights — EchoArt",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
};

const featured = [
  { src: "/portfolio-posterlounge/boreal-owl-moon.jpg", title: "Snowy Owl Under Northern Lights and Full Moon", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/aurora-ice-lake.jpg", title: "Aurora Over a Frozen Mountain Lake", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/arctic-fox-starlight.jpg", title: "Arctic Fox Leaping Through Starlight Snow", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/pine-aurora-cathedral.jpg", title: "Aurora Cathedral in a Snowy Pine Forest", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/reindeer-snow-glow.jpg", title: "Reindeer in Snow at Dusk", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/ice-falls-moonlight.jpg", title: "Frozen Waterfall in Moonlight", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/snowshoe-hare-aurora.jpg", title: "Snowshoe Hare Under the Aurora", note: "4000 × 5600 · 300 DPI" },
];

const nature = [
  { src: "/portfolio-posterlounge/christmas-village.jpg", title: "Christmas Village at Dusk", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/winter-carriage-house.jpg", title: "Winter Carriage House in Snow", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/spring-tulip-garden.jpg", title: "Spring Tulip Garden Path", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/summer-hydrangea-gate.jpg", title: "Summer Hydrangea Garden Gate", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/autumn-maple-bridge.jpg", title: "Autumn Maple Bridge Over a Stream", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/autumn-orchard-harvest.jpg", title: "Autumn Orchard Harvest", note: "4000 × 5600 · 300 DPI" },
];

const animals = [
  { src: "/portfolio-posterlounge/red-panda-bamboo.jpg", title: "Red Panda in Bamboo", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/woodland-owl-acorns.jpg", title: "Woodland Owl with Acorns", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/fox-kite.jpg", title: "Fox Flying a Kite", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/rabbit-strawberries.jpg", title: "Rabbit Among Strawberries", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/kitten-stars.jpg", title: "Kitten Reaching for Stars", note: "4000 × 5600 · 300 DPI" },
];

const surreal = [
  { src: "/portfolio-posterlounge/owl-in-the-branches.jpg", title: "Owl Eyes in Winter Branches at Sunset", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/lavender-origami.jpg", title: "Lavender Origami Crane", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/pink-marsh-orb.jpg", title: "Pink Marsh in a Glass Orb", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/tangerine-harbour.jpg", title: "Tangerine Harbour", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/arctic-mint-cream.jpg", title: "Arctic Mint Waves", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/pink-salt-dolphin.jpg", title: "Dolphin in Pink Salt Waves", note: "4000 × 5600 · 300 DPI" },
  { src: "/portfolio-posterlounge/soda-can-laptop.jpg", title: "Soda Can and Laptop Pop Surrealism", note: "4000 × 5600 · 300 DPI" },
];

function Work({ src, title, note }: { src: string; title: string; note: string }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ background: "#14213d", padding: "18px 18px 14px", boxShadow: "0 18px 40px rgba(10,15,35,.28)" }}>
        <div style={{ background: "#fff", padding: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={title} style={{ width: "100%", display: "block" }} loading="lazy" />
        </div>
      </div>
      <figcaption style={{ paddingTop: 12 }}>
        <div style={{ fontWeight: 700, fontSize: 18 }}>{title}</div>
        <div style={{ color: "#5b6478", fontSize: 14 }}>{note}</div>
      </figcaption>
    </figure>
  );
}

function Section({ title, intro, works, cols }: { title: string; intro: string; works: typeof featured; cols: number }) {
  return (
    <section style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 24px 8px" }}>
      <h2 style={{ fontSize: 34, margin: "0 0 10px" }}>{title}</h2>
      <p style={{ color: "#454e63", fontSize: 17, lineHeight: 1.6, maxWidth: 760, margin: "0 0 32px" }}>{intro}</p>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fit,minmax(${cols === 4 ? 230 : 280}px,1fr))`, gap: 28 }}>
        {works.map((w) => <Work key={w.src} {...w} />)}
      </div>
    </section>
  );
}

export default function PortfolioPosterlounge() {
  return (
    <main style={{ background: "#f7f3ea", color: "#17203a", fontFamily: "Georgia, 'Times New Roman', serif" }}>
      <header style={{ background: "#101a33", color: "#f7f3ea", padding: "72px 24px 60px", textAlign: "center" }}>
        <div style={{ letterSpacing: 4, fontSize: 13, textTransform: "uppercase", color: "#e8c87a" }}>EchoArt · Quebec, Canada</div>
        <h1 style={{ fontSize: 52, margin: "16px 0 14px", lineHeight: 1.1 }}>Northern nights,<br />warm light for every room</h1>
        <p style={{ maxWidth: 780, margin: "0 auto", fontSize: 19, lineHeight: 1.65, color: "#d9deeb" }}>
          From Quebec, Canada, I create luminous illustrations of boreal nights, wild animals
          and cosy winter light — made to warm living rooms, bedrooms and children's rooms.
          Every visual is prepared in very high resolution (300 DPI) with marked contrasts and
          clean contours, optimised for posters, canvas, acrylic and aluminium.
        </p>
        <p style={{ marginTop: 26, fontSize: 16, color: "#e8c87a" }}>Nicholas Gagnon — artist portfolio</p>
      </header>

      <Section title="Northern Night — featured wall art" cols={4}
        intro="Moonlit forests and luminous night scenes: the signature EchoArt worlds, in vertical compositions designed for framed posters and canvas prints, readable from across the room."
        works={featured} />

      <Section title="Four Seasons in the Wild" cols={3}
        intro="Christmas and winter first, then spring, summer and autumn: seasonal scenes made for the moments when people redecorate their walls."
        works={nature} />

      <Section title="Boreal Friends — joyful animals" cols={4}
        intro="Single, characterful animals with soft light and warm colours — for children's rooms, nurseries and cosy corners. A growing series, designed to work alone or as pairs and gallery walls."
        works={animals} />

      <Section title="Surreal luminous scenes" cols={4}
        intro="Dreamlike, saturated compositions where nature turns into architecture, glass and light — statement pieces for living rooms and creative spaces."
        works={surreal} />

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "64px 24px 8px" }}>
        <h2 style={{ fontSize: 34, margin: "0 0 18px" }}>A catalogue that keeps growing</h2>
        <p style={{ color: "#454e63", fontSize: 17, lineHeight: 1.65, maxWidth: 820 }}>
          Beyond this selection, EchoArt produces new series continuously, organised as
          collections: Northern Night (aurora, moon and nocturnal animals), Boreal Friends
          (joyful wild animals), Four Seasons in the Wild (Christmas and winter first, then
          spring, summer and autumn), and Moonlit Animals. Canadian and boreal nature is the
          origin and the distinction; series can be developed around your themes and formats.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20, marginTop: 30 }}>
          {[
            ["Print-ready files", "4000 × 5600 full-bleed vertical compositions, including poster versions of every character artwork, 300 DPI, clean contours, vibrant colour, croppable to standard poster ratios."],
            ["Made for your materials", "Strong contrast and luminous detail that hold up on poster paper, canvas, acrylic and aluminium alike."],
            ["Original work", "Every artwork is an original EchoArt creation — no brands, no logos, no known characters."],
            ["Reliable supply", "New artworks every week, organised in series, with titles and keywords prepared for catalogue use."],
          ].map(([t, d]) => (
            <div key={t} style={{ background: "#fff", border: "1px solid #e5dcc8", padding: 22 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>{t}</div>
              <div style={{ color: "#454e63", fontSize: 15, lineHeight: 1.6 }}>{d}</div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ textAlign: "center", padding: "72px 24px 80px" }}>
        <h2 style={{ fontSize: 32, margin: "0 0 12px" }}>Let's put EchoArt on your walls</h2>
        <p style={{ color: "#454e63", fontSize: 17, lineHeight: 1.6 }}>
          Nicholas Gagnon · EchoArt · Longueuil, Quebec, Canada<br />
          <a href="mailto:nicogag6@gmail.com" style={{ color: "#8a5a12", fontWeight: 700 }}>nicogag6@gmail.com</a>
        </p>
      </footer>
    </main>
  );
}
