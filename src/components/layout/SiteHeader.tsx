"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { emitSoundEvent } from "@/lib/soundEffects";

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function MagneticNavItem({
  children,
  strength = 0.28,
  maxOffset = 7,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  maxOffset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 20, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 320, damping: 20, mass: 0.45 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-maxOffset, Math.min(maxOffset, dx)));
    y.set(Math.max(-maxOffset, Math.min(maxOffset, dy)));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        emitSoundEvent("close");
        setOpenForPath(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#282D2B] bg-[#08090A]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <MagneticNavItem strength={0.25} maxOffset={6}>
            <Link
              href="/"
              className="group inline-flex shrink-0 items-center gap-2.5 text-[#F4F5F3]"
              aria-label="Sarthak Shaw — Home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#282D2B] bg-[#101214] font-mono text-xs font-semibold tracking-tight text-[#C5F467] transition-colors group-hover:border-[#C5F467]">
                SS
              </span>
              <span className="font-display text-sm font-bold tracking-wide text-[#F4F5F3] sm:text-base">
                SARTHAK<span className="text-[#C5F467]">.</span>
              </span>
            </Link>
          </MagneticNavItem>

          {/* Desktop navigation with magnetic cursor pull */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <MagneticNavItem key={item.href} strength={0.3} maxOffset={7}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "text-[#F4F5F3]"
                        : "text-[#969B99] hover:text-[#F4F5F3]"
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId={
                          prefersReduced ? undefined : "nav-active-pill"
                        }
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute right-2.5 bottom-0.5 left-2.5 h-[2px] bg-[#C5F467]"
                      />
                    ) : null}
                  </Link>
                </MagneticNavItem>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <MagneticNavItem
              strength={0.28}
              maxOffset={6}
              className="hidden sm:inline-flex"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#C5F467]/40 bg-[#C5F467]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#C5F467] transition-colors hover:bg-[#C5F467] hover:text-[#08090A]"
              >
                <span>Hire / Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </MagneticNavItem>

            <button
              type="button"
              onClick={() => {
                emitSoundEvent(mobileOpen ? "close" : "open");
                setOpenForPath((prev) => (prev === pathname ? null : pathname));
              }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#282D2B] bg-[#101214] text-[#F4F5F3] transition-all hover:border-[#C5F467] active:scale-95 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        {!prefersReduced ? (
          <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: "0% 50%" }}
            className="h-[2px] w-full bg-gradient-to-r from-[#C5F467]/40 via-[#C5F467] to-[#C5F467]"
          />
        ) : null}
      </header>

      {/* Mobile full-height drawer rendered outside <header> so backdrop-blur does not clip fixed positioning */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-[#282D2B] bg-[#08090A]/98 backdrop-blur-lg lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#969B99] uppercase">
                Navigation
              </p>
              <nav
                aria-label="Mobile navigation"
                className="mt-4 flex flex-col divide-y divide-[#282D2B]/70 border-y border-[#282D2B]"
              >
                {NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenForPath(null)}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[48px] items-center justify-between py-3.5 text-base font-medium transition-colors active:bg-[#101214] ${
                        active
                          ? "text-[#C5F467]"
                          : "text-[#F4F5F3] hover:text-[#C5F467]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#969B99]">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#969B99]"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-6 rounded-sm border border-[#282D2B] bg-[#101214] p-4">
                <p className="font-mono text-[11px] tracking-wider text-[#C5F467] uppercase">
                  {PROFILE.availability}
                </p>
                <p className="mt-1.5 text-sm text-[#969B99]">
                  {PROFILE.email}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-[#282D2B] px-3 py-1.5 font-mono text-xs text-[#F4F5F3] hover:border-[#C5F467]"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-[#282D2B] px-3 py-1.5 font-mono text-xs text-[#F4F5F3] hover:border-[#C5F467]"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-[#282D2B] px-3 py-1.5 font-mono text-xs text-[#F4F5F3] hover:border-[#C5F467]"
                  >
                    LeetCode
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
