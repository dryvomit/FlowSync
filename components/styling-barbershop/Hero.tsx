"use client"

import BaseHero from "@/components/base-barbershop/Hero"

type BarbershopHeroProps = {
  headline: string
  subheadline: string
  ctaText: string
  ctaLink: string
  backgroundImage?: string
  address: string
  variant?: "dark" | "light"
}

export default function BarbershopHero({
  headline,
  subheadline,
  ctaText,
  ctaLink,
  backgroundImage,
  address,
  variant = "dark",
}: BarbershopHeroProps) {
  return (
    <BaseHero
      headline={headline}
      subheadline={subheadline}
      ctaText={ctaText}
      ctaLink={ctaLink}
      backgroundImage={backgroundImage}
      address={address}
      renderHero={({ headline, subheadline, ctaText, ctaLink, backgroundImage, address }) => (
        <section
          style={{
            backgroundColor: "#0B0B0B",
            minHeight: "100vh",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
          }}
        >
          {/* Left — Editorial text block */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "128px 64px 64px 80px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-bebas), sans-serif",
                color: "#B08B57",
                fontSize: "13px",
                letterSpacing: "0.2em",
                marginBottom: "24px",
              }}
            >
              {address}
            </p>

            <h1
              style={{
                fontFamily: "var(--font-bebas), sans-serif",
                color: "#F3EFE8",
                fontSize: "96px",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                marginBottom: "32px",
                textTransform: "uppercase",
              }}
            >
              {headline}
            </h1>

            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                color: "#F3EFE8",
                opacity: 0.6,
                fontSize: "18px",
                lineHeight: 1.6,
                marginBottom: "48px",
                maxWidth: "420px",
              }}
            >
              {subheadline}
            </p>

            <div style={{ display: "flex", gap: "16px" }}>
              <a
                href={ctaLink}
                style={{
                  backgroundColor: "#B08B57",
                  color: "#0B0B0B",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontWeight: 600,
                  fontSize: "14px",
                  letterSpacing: "0.05em",
                  padding: "16px 28px",
                  borderRadius: "14px",
                  textDecoration: "none",
                  transition: "all 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  display: "inline-block",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "scale(1.03)"
                  e.currentTarget.style.backgroundColor = "#C49A61"
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "scale(1)"
                  e.currentTarget.style.backgroundColor = "#B08B57"
                }}
              >
                {ctaText}
              </a>

              <a
                href="#services"
                style={{
                  backgroundColor: "transparent",
                  color: "#F3EFE8",
                  fontFamily: "var(--font-inter), sans-serif",
                  fontWeight: 500,
                  fontSize: "14px",
                  letterSpacing: "0.05em",
                  padding: "16px 28px",
                  borderRadius: "14px",
                  border: "1px solid rgba(243,239,232,0.25)",
                  textDecoration: "none",
                  transition: "all 300ms cubic-bezier(0.22, 1, 0.36, 1)",
                  display: "inline-block",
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
                VIEW SERVICES
              </a>
            </div>
          </div>

          {/* Right — Cinematic image */}
          <div style={{ position: "relative", overflow: "hidden" }}>
            {backgroundImage ? (
              <img
                src={backgroundImage}
                alt="Hero"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "brightness(0.85)",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#171717",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#B08B57",
                  fontFamily: "var(--font-bebas), sans-serif",
                  fontSize: "18px",
                  letterSpacing: "0.2em",
                  opacity: 0.4,
                }}
              >
                IMAGE PLACEHOLDER
              </div>
            )}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to right, #0B0B0B 0%, transparent 30%)",
              }}
            />
          </div>
        </section>
      )}
    />
  )
}