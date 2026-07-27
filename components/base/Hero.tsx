"use client"

type HeroProps = {
  headline: string
  subheadline: string
  ctaText: string
  ctaLink: string
  backgroundImage?: string
  address: string
  renderHero: (props: {
    headline: string
    subheadline: string
    ctaText: string
    ctaLink: string
    backgroundImage?: string
    address: string
  }) => React.ReactNode
}

export default function Hero({
  headline,
  subheadline,
  ctaText,
  ctaLink,
  backgroundImage,
  address,
  renderHero,
}: HeroProps) {
  return (
    <>
      {renderHero({
        headline,
        subheadline,
        ctaText,
        ctaLink,
        backgroundImage,
        address,
      })}
    </>
  )
}