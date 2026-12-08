export type NavItem = {
  href: string;
  label: string;
  pill?: boolean;
};

export const mainNav: NavItem[] = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/player-portal", label: "PLAYER PORTAL" },
  { href: "/news", label: "NEWS" },
  { href: "/contact", label: "CONTACT", pill: true },
];

export const footerNav = [
  { href: "/about", label: "ABOUT" },
  { href: "/news", label: "NEWS" },
  { href: "/player-portal", label: "PLAYER PORTAL" },
  { href: "/contact", label: "CONTACT" },
] as const;

/** Extra marketing pages (linked from About/services; not all in main nav) */
export const secondaryNav = [
  { href: "/draft", label: "DRAFT" },
  { href: "/marketing", label: "MARKETING" },
  { href: "/facility", label: "FACILITY" },
] as const;

export const socialLinks = [
  { href: "https://facebook.com", label: "Facebook" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://x.com", label: "X" },
] as const;
