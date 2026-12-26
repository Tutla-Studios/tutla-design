import React from "react";
import { SmartLink } from "../primitives/SmartLink";
import type { NavLink } from "./Navbar";

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface FooterSocial {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export interface TutlaFooterProps {
  /** The wordmark. Defaults to "tutla"; a product can use its own name, e.g. "tuskcord". */
  brand?: string;
  /** Text after the wordmark, e.g. ".net", " wiki" or ".tutla.net". */
  brandSuffix?: string;
  /** Where the wordmark links to. */
  brandHref?: string;
  /** Short line under the wordmark. */
  blurb?: string;
  /**
   * Base address of tutla.net. Links to tutla.net pages are built from it, so
   * tutla.net itself can pass `""` to get relative links.
   */
  home?: string;
  /**
   * This site's own columns, as many as it needs. They come first, beside the
   * wordmark, and the shared studio columns move to a row of their own below.
   */
  siteColumns?: FooterColumn[];
  /** Titles of shared columns to leave out on this site, e.g. `["Legal"]`. */
  hideShared?: string[];
  /** Replace the shared studio columns. Defaults to `tutlaFooterColumns(home)`. */
  sharedColumns?: FooterColumn[];
  /** Heading over the shared row when the site has its own columns. */
  sharedTitle?: string;
  /** @deprecated Use `siteColumns`. */
  extraColumns?: FooterColumn[];
  /** @deprecated Use `sharedColumns`. */
  columns?: FooterColumn[];
  /** Replace the icon row. Defaults to `TUTLA_FOOTER_SOCIAL`. */
  social?: FooterSocial[];
  /** Text at the bottom left. Defaults to "© <year> Tutla. Useful, open, and actually good." */
  copyright?: React.ReactNode;
  /**
   * This site's domain, e.g. "wiki.tutla.net". Shown in the bottom bar, and
   * shared links that point to this site's own home page are left out.
   */
  site?: string;
  style?: React.CSSProperties;
  className?: string;
}

const svg = (children: React.ReactNode, filled = true) => (
  <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"
    fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"}
    strokeWidth={filled ? undefined : 2} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const GITHUB_ICON = svg(<path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.58v-2.03c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3" />);
const DISCORD_ICON = svg(<path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.6 1.25a18.3 18.3 0 0 0-5.49 0 12.6 12.6 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.7 19.7 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06c0 .02.01.04.03.06a19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-1.99a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1 0-.12l.37-.3a.07.07 0 0 1 .08 0c3.93 1.8 8.18 1.8 12.06 0a.07.07 0 0 1 .08 0l.37.3a.08.08 0 0 1 0 .12c-.6.35-1.22.65-1.87.9a.08.08 0 0 0-.04.1c.36.7.77 1.36 1.22 2a.08.08 0 0 0 .09.02 19.8 19.8 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />);
const WIKI_ICON = svg(<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>, false);
const INSTAGRAM_ICON = svg(<><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>, false);
const YOUTUBE_ICON = svg(<path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />);

/** The studio's social links, as shown in every Tutla footer. */
export const TUTLA_FOOTER_SOCIAL: FooterSocial[] = [
  { label: "GitHub", href: "https://github.com/Tutla-Studios", icon: GITHUB_ICON },
  { label: "Discord", href: "https://discord.tutla.net", icon: DISCORD_ICON },
  { label: "Wiki", href: "https://wiki.tutla.net", icon: WIKI_ICON },
  { label: "Instagram", href: "https://www.instagram.com/tutla_net/", icon: INSTAGRAM_ICON },
  { label: "YouTube", href: "https://youtube.com/@tutlamc", icon: YOUTUBE_ICON },
];

/** The shared link columns: apps, Minecraft, developers, studio and legal. `home` is tutla.net's address ("" for relative links on tutla.net). */
export function tutlaFooterColumns(home = "https://tutla.net"): FooterColumn[] {
  return [
    {
      title: "Apps",
      links: [
        { label: "Riddance", href: "https://riddance.tutla.net" },
        { label: "TuskCord", href: "https://tuskcord.tutla.net" },
        { label: "Medieval Library", href: "https://medieval.tutla.net" },
        { label: "Tutla Assistant", href: "https://assistant.tutla.net" },
        { label: "Twoice", href: `${home}/#projects` },
      ],
    },
    {
      title: "Minecraft",
      links: [
        { label: "PvP+", href: "https://modrinth.com/plugin/pvp-plus-plugin", external: true },
        { label: "Manhunt+", href: "https://github.com/Tutla-Studios/manhunt-plus", external: true },
        { label: "TutlaClient", href: "https://github.com/Tutla-Studios/TutlaClient", external: true },
        { label: "Tums", href: "https://wiki.tutla.net/tums" },
        { label: "CTML", href: "https://wiki.tutla.net/ctml" },
        { label: "All on Modrinth", href: "https://modrinth.com/user/TutlaMC", external: true },
      ],
    },
    {
      title: "Developers",
      links: [
        { label: "TuSK", href: "https://tusk.tutla.net" },
        { label: "Tusan", href: "https://wiki.tutla.net/tusan" },
        { label: "Wiki", href: "https://wiki.tutla.net" },
        { label: "Tools", href: "https://tools.tutla.net" },
        { label: "Tracker", href: "https://tracker.tutla.net" },
        { label: "Status", href: "https://status.tutla.net" },
      ],
    },
    {
      title: "Studio",
      links: [
        { label: "All projects", href: `${home}/#projects` },
        { label: "About", href: `${home}/about` },
        { label: "Blog", href: `${home}/blog` },
        { label: "Shop", href: `${home}/shop` },
        { label: "Hiring", href: `${home}/hiring` },
        { label: "Contact", href: `${home}/contact` },
        { label: "Account", href: "https://account.tutla.net" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms", href: `${home}/legal/terms` },
        { label: "Privacy", href: `${home}/legal/privacy` },
        { label: "Cookies", href: `${home}/legal/cookies` },
        { label: "Acceptable use", href: `${home}/legal/acceptable-use` },
        { label: "Copyright", href: `${home}/legal/copyright-policy` },
        { label: "RSS feed", href: `${home}/feed.xml` },
      ],
    },
  ];
}

/** Normalised address of a link, for spotting the same link twice. */
function linkKey(href: string): string {
  return href.replace(/^https?:\/\//, "").replace(/\/+$/, "").toLowerCase();
}

function FooterColumns({ cols, own = false }: { cols: FooterColumn[]; own?: boolean }) {
  return (
    <>
      {cols.map((col) => (
        <div key={col.title} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <p style={{
            fontSize: "0.62rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.16em", margin: "0 0 6px",
            color: own ? "var(--accent)" : "var(--text-muted)",
          }}>
            {col.title}
          </p>
          {col.links.map((l) => (
            <SmartLink key={l.label} href={l.href} external={l.external} className="tutla-footer-link">{l.label}</SmartLink>
          ))}
        </div>
      ))}
    </>
  );
}

/**
 * The footer every Tutla site shares. A site puts its own columns first with
 * `siteColumns`, beside the wordmark; the shared studio columns (apps,
 * Minecraft, developers, studio, legal) then sit in a row of their own below.
 * Without site columns, the shared columns sit beside the wordmark.
 *
 *   <TutlaFooter home="" site="tutla.net" />   // on tutla.net itself
 *   <TutlaFooter
 *     brandSuffix=" wiki" brandHref="/" site="wiki.tutla.net"
 *     siteColumns={[{ title: "Wiki", links: [{ label: "Getting started", href: "/tutla-wiki" }] }]}
 *   />
 */
export function TutlaFooter({
  brand = "tutla",
  brandSuffix = ".net",
  brandHref,
  blurb = "Open-source tools, plugins, mods, and software. Built by people who care about quality.",
  home = "https://tutla.net",
  siteColumns,
  hideShared = [],
  sharedColumns,
  sharedTitle = "More from Tutla",
  extraColumns,
  columns,
  social = TUTLA_FOOTER_SOCIAL,
  copyright,
  site,
  style = {},
  className,
}: TutlaFooterProps) {
  const own = siteColumns ?? extraColumns ?? [];
  // A link the site already shows, or one to the site's own home page, isn't repeated below.
  const taken = new Set(own.flatMap((c) => c.links.map((l) => linkKey(l.href))));
  if (site) taken.add(linkKey(site));
  const hidden = new Set(hideShared.map((t) => t.toLowerCase()));
  const shared = (sharedColumns ?? columns ?? tutlaFooterColumns(home))
    .filter((c) => !hidden.has(c.title.toLowerCase()))
    .map((c) => ({ ...c, links: c.links.filter((l) => !taken.has(linkKey(l.href))) }))
    .filter((c) => c.links.length > 0);
  const hasOwn = own.length > 0;

  return (
    <footer className={["tutla-footer", className].filter(Boolean).join(" ")}
      style={{ position: "relative", zIndex: 10, borderTop: "1px solid var(--border-1)", fontFamily: "var(--font-mono)", ...style }}>
      <div className="tutla-footer-main">
        <div className="tutla-footer-brand">
          <SmartLink href={brandHref ?? (home || "/")}
            style={{ display: "inline-flex", alignItems: "baseline", textDecoration: "none", color: "var(--tan-100)", marginBottom: 14 }}>
            <span style={{ fontWeight: 900, fontSize: "1.18rem", letterSpacing: "-0.02em" }}>{brand}</span>
            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", whiteSpace: "pre" }}>{brandSuffix}</span>
          </SmartLink>
          <p style={{ fontSize: "0.78rem", lineHeight: 1.65, color: "var(--text-muted)", margin: 0 }}>{blurb}</p>
          <div style={{ display: "flex", gap: 14, marginTop: 16 }}>
            {social.map((s) => (
              <SmartLink key={s.href} href={s.href} external aria-label={s.label} title={s.label} className="tutla-link-muted">
                {s.icon}
              </SmartLink>
            ))}
          </div>
        </div>
        <nav aria-label={hasOwn ? "Site" : "Footer"} className="tutla-footer-cols">
          <FooterColumns cols={hasOwn ? own : shared} own={hasOwn} />
        </nav>
      </div>
      {hasOwn && shared.length > 0 ? (
        <div className="tutla-footer-shared">
          <p className="tutla-footer-shared-title">{sharedTitle}</p>
          <nav aria-label={sharedTitle} className="tutla-footer-cols">
            <FooterColumns cols={shared} />
          </nav>
        </div>
      ) : null}
      <div className="tutla-footer-bottom">
        <span>{copyright ?? `© ${new Date().getFullYear()} Tutla. Useful, open, and actually good.`}</span>
        {site ? <span>{site}</span> : null}
      </div>
    </footer>
  );
}
