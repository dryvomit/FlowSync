"use client"

import BaseHeader from "@/components/base-barbershop/Header"

type BarbershopHeaderProps = {
  brandName: string
  logo?: string
  phone: string
  hours: string
  lang?: "EN" | "GR"
}

export default function BarbershopHeader({
  brandName,
  logo,
  phone,
  hours,
  lang,
}: BarbershopHeaderProps) {
  return (
    <BaseHeader
      brandName={brandName}
      logo={logo}
      phone={phone}
      hours={hours}
      lang={lang}
      renderHeader={(scrolled, currentLang, toggleLang) => (
        <header
          style={{
            backgroundColor: scrolled ? "rgba(11,11,11,0.95)" : "transparent",
            backdropFilter: scrolled ? "blur(12px)" : "none",
            borderBottom: scrolled ? "1px solid #B08B57" : "1px solid transparent",
            transition: "all 400ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="fixed top-0 left-0 w-full z-50"
        >
          <div className="max-w-7xl mx-auto px-8 flex items-center justify-between"
            style={{ height: "88px" }}
          >

            {/* Left — Logo + Brand name */}
            <div className="flex items-center gap-3">
              {logo && (
                <img src={logo} alt={brandName} className="h-8 w-8 object-contain" />
              )}
              <span
                style={{
                  fontFamily: "var(--font-bebas), sans-serif",
                  color: "#F3EFE8",
                  fontSize: "22px",
                  letterSpacing: "0.08em",
                }}
              >
                {brandName}
              </span>
            </div>

            {/* Right — Contact info + Language switch */}
            <div className="flex items-center gap-8"
              style={{ color: "#F3EFE8", fontSize: "13px", opacity: 0.75 }}
            >
              <a
                href={`tel:${phone}`}
                style={{ transition: "color 300ms" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#B08B57")}
                onMouseLeave={e => (e.currentTarget.style.color = "#F3EFE8")}
              >
                {phone}
              </a>

              <span className="hidden md:block">
                {hours}
              </span>

              <button
                onClick={toggleLang}
                style={{
                  border: "1px solid rgba(243,239,232,0.25)",
                  color: "#F3EFE8",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  transition: "all 300ms",
                  background: "transparent",
                  cursor: "pointer",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#B08B57"
                  e.currentTarget.style.color = "#B08B57"
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(243,239,232,0.25)"
                  e.currentTarget.style.color = "#F3EFE8"
                }}
              >
                {currentLang === "EN" ? "GR" : "EN"}
              </button>
            </div>
          </div>
        </header>
      )}
    />
  )
}