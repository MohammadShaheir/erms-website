// Society banner (public/img/banner-*.{webp,jpg}) with light CSS motion:
// fade/zoom in on load, a slow light sweep, and pulsing glow on the network nodes.
// Node positions are percentages of the banner image (3168x792 original).
const nodes: { x: number; y: number; gold?: boolean }[] = [
  { x: 83.1, y: 22.1 },
  { x: 91.8, y: 15.8 },
  { x: 95.3, y: 34.3, gold: true },
  { x: 88.0, y: 41.0 },
  { x: 97.3, y: 56.2 },
  { x: 91.5, y: 66.5 },
  { x: 94.8, y: 77.3, gold: true },
  { x: 87.6, y: 79.8 },
];

export default function HeroBanner() {
  return (
    <section className="bg-navy-900">
      <div className="banner relative mx-auto max-w-[1920px] overflow-hidden">
        <picture>
          <source
            type="image/webp"
            srcSet="/img/banner-1200.webp 1200w, /img/banner-2400.webp 2400w"
            sizes="(min-width: 1920px) 1920px, 100vw"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/banner-2400.jpg"
            srcSet="/img/banner-1200.jpg 1200w, /img/banner-2400.jpg 2400w"
            sizes="(min-width: 1920px) 1920px, 100vw"
            width={2400}
            height={600}
            fetchPriority="high"
            alt="الجمعية المصرية لدرء المخاطر - نحو وطن أكثر أمناً: إدارة المخاطر، إدارة الأزمات، السلامة والوقاية"
            className="banner-img block h-auto w-full"
          />
        </picture>
        <span className="banner-shine" aria-hidden="true" />
        {nodes.map((n, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`banner-node${n.gold ? " banner-node-gold" : ""}`}
            style={{ left: `${n.x}%`, top: `${n.y}%`, animationDelay: `${(i * 0.37).toFixed(2)}s` }}
          />
        ))}
      </div>
    </section>
  );
}
