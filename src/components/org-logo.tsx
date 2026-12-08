/** Logo files in /public/logos (Wikimedia Commons, public domain). Ratio = width / height. */
const LOGOS: Record<string, { src: string; ratio: number }> = {
  'sopra-steria': { src: '/logos/sopra-steria.svg', ratio: 1024 / 137 },
  'cma-cgm': { src: '/logos/cma-cgm.svg', ratio: 536 / 327 },
  'univ-bordeaux': { src: '/logos/univ-bordeaux.png', ratio: 1 },
};

export function hasLogo(key?: string) {
  return !!key && key in LOGOS;
}

/** Original colours, on a light tile so they read the same in both themes. */
export function LogoTile({ logo, name }: { logo: string; name: string }) {
  const l = LOGOS[logo];
  if (!l) return null;
  return (
    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-rule bg-[#ffffff] p-2">
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo, no optimisation needed */}
      <img src={l.src} alt={name} className="max-h-full max-w-full object-contain" loading="lazy" decoding="async" />
    </span>
  );
}

/** Single-colour rendering via CSS mask, tinted with the current text colour. */
export function LogoMono({ logo, name, height = 22 }: { logo: string; name: string; height?: number }) {
  const l = LOGOS[logo];
  if (!l) return null;
  const mask = `url(${l.src}) center / contain no-repeat`;
  return (
    <span
      role="img"
      aria-label={name}
      className="inline-block bg-current"
      style={{ height, width: Math.round(height * Math.min(l.ratio, 7.5)), mask, WebkitMask: mask }}
    />
  );
}
