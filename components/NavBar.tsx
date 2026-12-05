"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ChevronDown, Shield, Award } from "lucide-react";

type ImageProps = {
  url?: string;
  src: string;
  alt?: string;
};

type NavLink = {
  url: string;
  title: string;
  subMenuLinks?: NavLink[];
};

type Props = {
  logo: ImageProps;
  brandName: string;
  navLinks: NavLink[];
  ctaButton?: {
    title: string;
    href: string;
  };
};

export type Navbar1Props = Partial<Props>;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const hasSubMenu = (link: NavLink) =>
  Boolean(link.subMenuLinks && link.subMenuLinks.length > 0);

export const NavBar = (props: Navbar1Props) => {
  const { logo, brandName, navLinks, ctaButton } = {
    ...Navbar1Defaults,
    ...props,
  };
  const pathname = usePathname() ?? "";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scroll state (also runs once on mount so a reload mid-page is correct)
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything whenever the route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  // Close the mobile menu if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const closeDropdown = useCallback(() => setOpenDropdown(null), []);

  const isActive = (url: string) =>
    url === "/"
      ? pathname === "/"
      : pathname === url || pathname.startsWith(`${url}/`);

  // Transparent only at the top of the home page (where the hero sits behind it)
  const isSolid = isScrolled || isMenuOpen || pathname !== "/";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          isSolid
            ? "border-border/50 bg-background/95 shadow-sm backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-full items-center justify-between px-25">
          {/* Logo */}
          <Link
            href={logo.url || "/"}
            className={`flex shrink-0 items-center gap-3 rounded-lg ${focusRing}`}
            aria-label={`${brandName} home`}
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              {logo.src ? (
                <Image
                  src={logo.src}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-lg object-cover"
                  priority
                />
              ) : (
                <span
                  className="text-xl font-bold text-primary-foreground"
                  aria-hidden="true"
                >
                  {brandName.charAt(0)}
                </span>
              )}
              <span
                className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-background"
                aria-hidden="true"
              />
            </div>
          <span className={`hidden text-lg font-semibold md:block ${isSolid ? "text-foreground" : "text-white"}`}>
            {brandName}
          </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:block" aria-label="Main">
            <ul className="flex items-center gap-1">
              {navLinks.map((navLink) => (
                <li key={navLink.url} className="relative">
                  {hasSubMenu(navLink) ? (
                    <DesktopDropdown
                      navLink={navLink}
                      active={isActive(navLink.url)}
                      isOpen={openDropdown === navLink.title}
                      onOpen={() => setOpenDropdown(navLink.title)}
                      onClose={closeDropdown}
                      isActive={isActive}
                      currentPath={pathname}
                      isSolid={isSolid}
                    />
                  ) : (
                    <Link
                      href={navLink.url}
                      aria-current={isActive(navLink.url) ? "page" : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${focusRing} ${
                        isActive(navLink.url)
                          ? isSolid
                            ? "bg-primary/5 text-primary"
                            : "bg-primary/10 text-white"
                          : isSolid
                          ? "text-foreground/70 hover:bg-muted hover:text-primary"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {navLink.title}
                    </Link>
                  )}
                </li>
              ))}

              {ctaButton && (
                <li className="ml-3">
                  <Link
                    href={ctaButton.href}
                    className={`inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 hover:shadow-xl ${focusRing}`}
                  >
                    {ctaButton.title}
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            ref={toggleRef}
            type="button"
            className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors lg:hidden ${focusRing} ${
              isSolid
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/*
        Rendered as a sibling of <header>, not a child. The header uses
        backdrop-filter, which turns it into the containing block for any
        `position: fixed` descendants and would squash the panel into 64px.
      */}
      {isMenuOpen && (
        <MobileMenu
          brandName={brandName}
          navLinks={navLinks}
          ctaButton={ctaButton}
          isActive={isActive}
          onClose={closeMenu}
          returnFocusRef={toggleRef}
        />
      )}
    </>
  );
};

/* -------------------------------------------------------------------------- */
/*  Desktop dropdown                                                          */
/* -------------------------------------------------------------------------- */

const DesktopDropdown = ({
  navLink,
  active,
  isOpen,
  onOpen,
  onClose,
  isActive,
  currentPath,
  isSolid,
}: {
  navLink: NavLink;
  active: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  isActive: (url: string) => boolean;
  currentPath: string;
  isSolid: boolean;
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const menuId = useId();

  const cancelClose = () => clearTimeout(timer.current);
  const closeSoon = () => {
    cancelClose();
    timer.current = setTimeout(onClose, 150);
  };

  useEffect(() => cancelClose, []);

  // Click outside + Escape while open
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) onClose();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      ref={wrapperRef}
      // Hover only for real mice, so touch taps don't open-then-instantly-toggle
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          cancelClose();
          onOpen();
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") closeSoon();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={`flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${focusRing} ${
          active || isOpen
            ? isSolid
              ? "bg-primary/5 text-primary"
              : "bg-primary/10 text-white"
            : isSolid
            ? "text-foreground/70 hover:bg-muted hover:text-primary"
            : "text-white/80 hover:bg-white/10 hover:text-white"
        }`}
        onClick={() => (isOpen ? onClose() : onOpen())}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-controls={menuId}
      >
        {navLink.title}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${
            isOpen ? "rotate-180" : ""
          } ${isSolid ? "text-foreground/50" : "text-white/70"}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        // pt-2 is an invisible bridge so the pointer never leaves the wrapper
        // while travelling from the button to the panel
        <div
          id={menuId}
          className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
        >
          <ul className="min-w-[240px] overflow-hidden rounded-2xl border border-border bg-background p-1.5 shadow-xl animate-in fade-in-0 zoom-in-95 duration-150 motion-reduce:animate-none">
            <li>
              <Link
                href={navLink.url}
                aria-current={currentPath === navLink.url ? "page" : undefined}
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-primary/5 hover:text-primary ${focusRing}`}
              >
                All {navLink.title.toLowerCase()}
              </Link>
            </li>
            <li role="separator" className="mx-2 my-1 h-px bg-border" />
            {navLink.subMenuLinks?.map((subLink) => (
              <li key={subLink.url}>
                <Link
                  href={subLink.url}
                  aria-current={isActive(subLink.url) ? "page" : undefined}
                  className={`block rounded-xl px-4 py-2.5 text-sm transition-colors ${focusRing} ${
                    isActive(subLink.url)
                      ? "bg-primary/5 font-medium text-primary"
                      : "text-foreground/80 hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  {subLink.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Mobile menu                                                               */
/* -------------------------------------------------------------------------- */

const TRUST_BADGES = [
  { icon: Shield, label: "SAIPA & SAICA Registered", tone: "text-primary" },
  { icon: Award, label: "Since 2013", tone: "text-accent" },
];

const MobileMenu = ({
  brandName,
  navLinks,
  ctaButton,
  isActive,
  onClose,
  returnFocusRef,
}: {
  brandName: string;
  navLinks: NavLink[];
  ctaButton?: Props["ctaButton"];
  isActive: (url: string) => boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        returnFocusRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, returnFocusRef]);

  return (
    <>
      <div
        className="fixed inset-0 z-[55] bg-black/50 animate-in fade-in-0 duration-200 motion-reduce:animate-none lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={`${brandName} navigation`}
        className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-sm flex-col overflow-y-auto border-l border-border bg-background shadow-xl animate-in slide-in-from-right duration-200 motion-reduce:animate-none lg:hidden"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
          <span className="font-semibold text-foreground">Menu</span>
          <button
            ref={closeRef}
            type="button"
            className={`flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted ${focusRing}`}
            onClick={onClose}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4" aria-label="Mobile">
          <ul className="space-y-1">
            {navLinks.map((navLink) => (
              <li key={navLink.url}>
                {hasSubMenu(navLink) ? (
                  <MobileDropdown
                    navLink={navLink}
                    active={isActive(navLink.url)}
                    isActive={isActive}
                    onNavigate={onClose}
                  />
                ) : (
                  <Link
                    href={navLink.url}
                    aria-current={isActive(navLink.url) ? "page" : undefined}
                    className={`block rounded-xl px-3 py-3 text-base font-medium transition-colors ${focusRing} ${
                      isActive(navLink.url)
                        ? "bg-primary/5 text-primary"
                        : "text-foreground/70 hover:bg-muted hover:text-primary"
                    }`}
                    onClick={onClose}
                  >
                    {navLink.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {ctaButton && (
            <Link
              href={ctaButton.href}
              className={`mt-4 block w-full rounded-xl bg-primary px-5 py-3 text-center text-base font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 ${focusRing}`}
              onClick={onClose}
            >
              {ctaButton.title}
            </Link>
          )}
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-4 border-t border-border px-4 py-5 text-xs text-muted-foreground">
          {TRUST_BADGES.map(({ icon: Icon, label, tone }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon className={`h-3.5 w-3.5 ${tone}`} aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </aside>
    </>
  );
};

const MobileDropdown = ({
  navLink,
  active,
  isActive,
  onNavigate,
}: {
  navLink: NavLink;
  active: boolean;
  isActive: (url: string) => boolean;
  onNavigate: () => void;
}) => {
  // Start open when the visitor is already inside this section
  const [isOpen, setIsOpen] = useState(active);
  const panelId = useId();

  return (
    <div>
      <button
        type="button"
        className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors ${focusRing} ${
          active || isOpen
            ? "bg-primary/5 text-primary"
            : "text-foreground/70 hover:bg-muted hover:text-primary"
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        {navLink.title}
        <ChevronDown
          className={`h-5 w-5 text-foreground/50 transition-transform duration-200 motion-reduce:transition-none ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          id={panelId}
          className="ml-3 mt-1 space-y-1 border-l-2 border-primary/20 pl-3"
        >
          <li>
            <Link
              href={navLink.url}
              className={`block rounded-lg px-2 py-2.5 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-primary ${focusRing}`}
              onClick={onNavigate}
            >
              All {navLink.title.toLowerCase()}
            </Link>
          </li>
          {navLink.subMenuLinks?.map((subLink) => (
            <li key={subLink.url}>
              <Link
                href={subLink.url}
                aria-current={isActive(subLink.url) ? "page" : undefined}
                className={`block rounded-lg px-2 py-2.5 text-sm transition-colors ${focusRing} ${
                  isActive(subLink.url)
                    ? "font-medium text-primary"
                    : "text-foreground/70 hover:bg-muted hover:text-primary"
                }`}
                onClick={onNavigate}
              >
                {subLink.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Defaults                                                                  */
/* -------------------------------------------------------------------------- */

export const Navbar1Defaults: Props = {
  logo: {
    url: "/",
    src: "/images/3.png",
    alt: "Moagi Consulting",
  },
  brandName: "Moagi Consulting",
  navLinks: [
    { title: "Home", url: "/" },
    {
      title: "Services",
      url: "/services",
      subMenuLinks: [
        {
          title: "Financial Accounting",
          url: "/services/financial-accounting",
        },
        { title: "Business Advisory", url: "/services/business-advisory" },
        { title: "Income Tax", url: "/services/income-tax" },
        { title: "Independent Review", url: "/services/independent-review" },
        {
          title: "Corporate Secretarial",
          url: "/services/corporate-secretarial",
        },
      ],
    },
    { title: "About Us", url: "/about" },
    { title: "Contact", url: "/contact" },
  ],
  ctaButton: {
    title: "Book an appointment",
    href: "/contact",
  },
};
