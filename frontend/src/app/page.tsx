"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Flag from "react-world-flags";
import { FaInstagram, FaXTwitter, FaFacebookF, FaYoutube, FaLinkedinIn } from "react-icons/fa6";

/* ============ Static data ============ */

const SLIDES: { src: string; alt: string; overlay?: React.ReactNode }[] = [
  {
    src: "/slide1.png",
    alt: "Weekly deals slide 1",
    overlay: (
      <div className="absolute inset-3 flex flex-col justify-center px-6 sm:px-10 lg:px-16 pointer-events-none pb-8 sm:pb-12">
        <p className="text-white text-lg sm:text-2xl lg:text-3xl uppercase tracking-widest mb-2 sm:mb-3">
          Gifting Made Easier
        </p>
        <h2 className="text-white text-2xl sm:text-4xl lg:text-6xl font-extrabold leading-tight drop-shadow-md">
          Buy A Gift Card,<br />Get Cash Back Rewards
        </h2>
      </div>
    ),
  },
  { src: "/slide2.png", alt: "Weekly deals slide 2" },
];

const NAV_LINKS = ["Shop", "Winter Holiday Sale", "How it Works", "Refer & Earn", "Merchant Solutions"];
const FOOTER_LINKS = ["Privacy Policy", "Terms & Conditions", "Help Center", "Contact Us"];

/* ============ Types ============ */

interface StaticFeatureCardProps {
  image: string;
  text: string;
  showStoreBadges?: boolean;
}

/* ============ Page ============ */

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-geist-sans)]">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="flex items-center h-14 sm:h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Image src="/moola_icon.svg" alt="moola" height={24} width={100} className="sm:w-[120px]" />
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-10">
              {NAV_LINKS.map((label) => (
                <a
                  key={label}
                  href="#"
                  className="text-gray-800 hover:text-primary font-medium text-[13px] xl:text-[15px] transition-colors whitespace-nowrap"
                >
                  {label}
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex-shrink-0 flex items-center gap-2 sm:gap-3 ml-auto lg:ml-0">
              <a
                href="#"
                className="bg-primary hover:bg-primary-dark text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-bold tracking-wide transition-colors text-xs sm:text-sm uppercase whitespace-nowrap"
              >
                DOWNLOAD NOW
              </a>
              <div className="hidden sm:flex items-center gap-1.5 text-gray-800 font-semibold text-[13px] sm:text-[15px]">
                <Flag code="CA" style={{ width: 22, height: 16 }} className="rounded-[2px]" alt="Canada" />
                <span>CAD</span>
              </div>
              {/* Hamburger (mobile/tablet) */}
              <button
                className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 ml-1"
                aria-label="Toggle menu"
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </button>
            </div>
          </div>

          {/* Mobile Nav Drawer */}
          {menuOpen && (
            <div className="lg:hidden border-t border-gray-100 py-3 pb-4 flex flex-col gap-1">
              {NAV_LINKS.map((label) => (
                <a
                  key={label}
                  href="#"
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-800 hover:text-primary hover:bg-gray-50 font-medium text-[15px] px-3 py-2.5 rounded-lg transition-colors"
                >
                  {label}
                </a>
              ))}
              <div className="flex items-center gap-1.5 text-gray-800 font-semibold text-[15px] px-3 pt-2 sm:hidden">
                <Flag code="CA" style={{ width: 22, height: 16 }} className="rounded-[2px]" alt="Canada" />
                <span>CAD</span>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Search Bar */}
      <div className="bg-primary py-3 sm:py-4 px-4">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex max-h-[44px]">
            <input
              type="text"
              placeholder="Search over 250 gift card brands"
              className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-l-full bg-white text-gray-700 placeholder-gray-400 text-sm sm:text-base focus:outline-none min-w-0"
            />
            <button className="bg-[#4c0d94] hover:bg-white text-gray-200 px-4 sm:px-7 py-2 rounded-r-full transition-colors flex items-center justify-center">
              <SearchIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-white px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="max-w-[1200px] mx-auto rounded-2xl sm:rounded-3xl overflow-hidden">
          <HeroCarousel activeIndex={activeSlide} onChange={setActiveSlide} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-4 sm:py-8 px-3 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <StaticFeatureCard
              image="/static1.png"
              text="Send gift cards instantly through text."
              showStoreBadges
            />
            <StaticFeatureCard
              image="/static2.png"
              text="Invite a friend & get 1% Moola cash back on all their purchases."
            />
          </div>
        </div>
      </section>

      {/* Virtual Gifting Section */}
      <section className="py-4 sm:py-8 px-3 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-[#f0e6ff] rounded-2xl sm:rounded-3xl w-full flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-8 sm:py-12">
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2d0a6e] mb-3 sm:mb-4 leading-tight">
                Virtual Gifting With A Personal Touch
              </h2>
              <p className="text-gray-700 text-sm sm:text-[15px] max-w-[600px] mx-auto leading-relaxed">
                You can&apos;t always be there in person for special celebrations, but you can always send your
                regards and congratulations through email or text.{" "}
                <em>It&apos;s the thought that counts!!</em> Through
                Moola, you can send gifts from big and niche brands to your loved ones instantly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 sm:gap-8">
              {/* Left feature */}
              <div className="flex flex-col gap-3 sm:gap-4 md:pr-4 text-center md:text-left">
                <h3 className="text-[1.1rem] sm:text-[1.2rem] font-extrabold text-[#2d0a6e] leading-snug">
                  Hassle-free<br />long distance gift giving
                </h3>
                <p className="text-gray-700 text-[13px] sm:text-[14px] leading-relaxed">
                  Say goodbye to the stress of finding the perfect gift and having it arrive on-time.
                  With Moola, you can easily search, purchase and send digital gift cards in less than 1 minute.
                </p>
              </div>

              {/* Center — phone GIF */}
              <div className="flex justify-center items-center order-first md:order-none">
                <div className="relative flex justify-center items-center">
                  <div className="absolute w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] bg-[#d8adfc] rounded-[40%] -z-10 translate-y-6" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/attachment.gif"
                    alt="Moola app in action"
                    className="relative z-10 w-[180px] sm:w-[220px] drop-shadow-2xl rounded-[2rem]"
                  />
                </div>
              </div>

              {/* Right feature */}
              <div className="flex flex-col gap-3 sm:gap-4 md:pl-4 text-center md:text-left">
                <h3 className="text-[1.1rem] sm:text-[1.2rem] font-extrabold text-[#2d0a6e] leading-snug">
                  Monitor gift delivery as if<br />you&apos;re there
                </h3>
                <p className="text-gray-700 text-[13px] sm:text-[14px] leading-relaxed">
                  Stop questioning if a recipient has received your gift. Track gift card delivery
                  and open rates on the Moola App.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary">
        {/* Payment Methods Bar */}
        <div className="bg-[#3a1a8a] py-3 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
              <span className="text-white text-xs sm:text-sm font-medium">Accepted Payment Methods</span>
              <div className="flex items-center gap-2">
                <div className="bg-white rounded px-2 py-1 flex items-center justify-center h-7 w-12">
                  <span className="text-[#1a1f71] font-bold text-xs italic tracking-tight">VISA</span>
                </div>
                <div className="bg-white rounded px-2 py-1 flex items-center justify-center h-7 w-12">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-red-500 rounded-full opacity-90 -mr-1.5" />
                    <div className="w-4 h-4 bg-orange-400 rounded-full opacity-90" />
                  </div>
                </div>
                <div className="bg-white rounded px-2 py-1 flex items-center justify-center h-7 w-14">
                  <span className="text-[#f76f20] font-bold text-[9px] tracking-tight">DISCOVER</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-white text-xs sm:text-sm">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Payments Powered by</span>
              <Image src="/moneris.svg" alt="Moneris" height={20} width={68} className="brightness-0 invert sm:h-6 sm:w-20" />
            </div>
          </div>
        </div>

        {/* Main Footer */}
        <div className="pt-10 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1200px] mx-auto">
            {/* Logo + Links */}
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 py-6 sm:py-8 mb-4 sm:mb-6">
              <Image src="/moola_icon.svg" alt="moola" height={28} width={140} className="brightness-0 invert flex-shrink-0 sm:h-8 sm:w-[160px]" />
              <div className="flex flex-wrap justify-center sm:justify-between flex-1 gap-3 sm:gap-0 text-white">
                {FOOTER_LINKS.map((label) => (
                  <a key={label} href="#" className="underline underline-offset-4 hover:text-white/80 transition-colors font-medium text-sm sm:text-base whitespace-nowrap">
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center gap-5 sm:gap-6 mb-6 sm:mb-8">
              <a href="#" aria-label="Instagram" className="text-white hover:text-white/80 transition-colors">
                <FaInstagram className="w-5 h-5 sm:w-6 sm:h-6" size={22} />
              </a>
              <a href="#" aria-label="Twitter / X" className="text-white hover:text-white/80 transition-colors">
                <FaXTwitter className="w-5 h-5 sm:w-6 sm:h-6" size={22} />
              </a>
              <a href="#" aria-label="Facebook" className="text-white hover:text-white/80 transition-colors">
                <FaFacebookF className="w-5 h-5 sm:w-6 sm:h-6" size={22} />
              </a>
              <a href="#" aria-label="YouTube" className="text-white hover:text-white/80 transition-colors">
                <FaYoutube className="w-5 h-5 sm:w-6 sm:h-6" size={22} />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-white hover:text-white/80 transition-colors">
                <FaLinkedinIn className="w-5 h-5 sm:w-6 sm:h-6" size={22} />
              </a>
            </div>

            <p className="text-white/80 text-xs sm:text-sm text-center max-w-2xl mx-auto leading-relaxed px-2">
              Designated trademarks and brands are the property of their respective owners. Moola Inc. and its products are not affiliated or endorsed by such owners. Use of this (website/app) constitutes acceptance of Moola Inc. Privacy Policy and Terms of Use. Copyright © 2026 Moola Inc. All rights reserved.
            </p>
          </div>
        </div>

        <div className="bg-[#8942f4]/60 py-3 sm:py-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1200px] mx-auto text-center">
            <p className="text-white/90 text-xs sm:text-sm">Copyright © 2026 Moola Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============ Components ============ */

function SearchIcon() {
  return (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function StaticFeatureCard({ image, text, showStoreBadges }: StaticFeatureCardProps) {
  return (
    <div className="relative rounded-2xl overflow-hidden cursor-pointer h-[180px] sm:h-[220px] md:h-[240px]">
      <Image src={image} alt={text} fill className="object-cover" />
      <div className="absolute top-0 left-0 w-full sm:w-2/3 md:w-1/2 p-4 sm:p-6">
        <p className="text-white text-base sm:text-xl md:text-2xl font-bold leading-snug drop-shadow-md">{text}</p>
      </div>
      {showStoreBadges && (
        <div className="absolute bottom-0 left-0 p-3 sm:p-6 flex items-center gap-2 sm:gap-3">
          <Image src="/app-store.svg" alt="Download on the App Store" height={36} width={108} className="drop-shadow-md sm:h-[48px] sm:w-[144px]" />
          <Image src="/play-store.svg" alt="Get it on Google Play" height={36} width={108} className="drop-shadow-md sm:h-[48px] sm:w-[144px]" />
        </div>
      )}
    </div>
  );
}

function HeroCarousel({
  activeIndex,
  onChange,
}: {
  activeIndex: number;
  onChange: (next: number | ((prev: number) => number)) => void;
}) {
  const carouselId = useId();
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dragDx, setDragDx] = useState(0);
  const dragStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    startedAtMs: number;
  } | null>(null);

  // Auto-advance (paused while dragging)
  useEffect(() => {
    if (SLIDES.length <= 1 || isDragging) return;
    const id = window.setInterval(() => {
      onChange((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [isDragging, onChange]);

  const goTo = (idx: number) => {
    onChange(((idx % SLIDES.length) + SLIDES.length) % SLIDES.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (SLIDES.length <= 1) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startedAtMs: performance.now(),
    };
    setIsDragging(true);
    setDragDx(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = dragStateRef.current;
    if (!s || s.pointerId !== e.pointerId) return;
    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) return;
    setDragDx(dx);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = dragStateRef.current;
    if (!s || s.pointerId !== e.pointerId) return;
    try { (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId); } catch { /* ignore */ }

    const width = viewportRef.current?.clientWidth ?? 0;
    const dx = dragDx;
    const velocity = dx / Math.max(1, performance.now() - s.startedAtMs);
    let nextIndex = activeIndex;
    if (width > 0 && (Math.abs(dx) > width * 0.18 || Math.abs(velocity) > 0.6)) {
      nextIndex = dx < 0 ? activeIndex + 1 : activeIndex - 1;
    }
    setIsDragging(false);
    setDragDx(0);
    dragStateRef.current = null;
    goTo(nextIndex);
  };

  const translateX = -(activeIndex * (viewportRef.current?.clientWidth ?? 0)) + (isDragging ? dragDx : 0);

  return (
    <div
      ref={viewportRef}
      className="relative w-full h-[220px] sm:h-[360px] md:h-[440px] lg:h-[500px] overflow-hidden select-none touch-pan-y rounded-2xl sm:rounded-3xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="Hero slides"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
    >
      <div
        className={"flex h-full will-change-transform " + (isDragging ? "" : "transition-transform duration-300 ease-out")}
        style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
      >
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            id={`${carouselId}-slide-${idx}`}
            className="relative w-full h-full shrink-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${idx + 1} of ${SLIDES.length}: ${slide.alt}`}
            aria-hidden={idx !== activeIndex}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1200px"
              priority={idx === 0}
              draggable={false}
            />
            {slide.overlay}
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      {SLIDES.length > 1 && (
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goTo(idx)}
              className={
                "rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 " +
                (idx === activeIndex ? "w-3 h-3 bg-white" : "w-2 h-2 bg-white/55 hover:bg-white/80")
              }
              aria-label={`Go to slide ${idx + 1}`}
              aria-controls={`${carouselId}-slide-${idx}`}
              aria-current={idx === activeIndex ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
