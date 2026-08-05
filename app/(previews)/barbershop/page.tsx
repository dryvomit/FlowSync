"use client"

import BarbershopHero from "@/components/styling-barbershop/Hero"
import BarbershopHeader from "@/components/styling-barbershop/Header"
import BarbershopServies from "@/components/styling-barbershop/Services"
import { barbershopConfig } from "@/config/barbershop"
import BarbershopServices from "@/components/styling-barbershop/Services"

export default function BarbershopPreview() {
  return (
    <main>
      <a href="/">Home</a>
      <BarbershopHeader
        brandName={barbershopConfig.header.brandName}
        logo={barbershopConfig.header.logo}
        phone={barbershopConfig.header.phone}
        hours={barbershopConfig.header.hours}
      />

      <BarbershopHero
        headline={barbershopConfig.hero.headline}
        subheadline={barbershopConfig.hero.subheadline}
        ctaText={barbershopConfig.hero.ctaText}
        ctaLink={barbershopConfig.hero.ctaLink}
        backgroundImage={barbershopConfig.hero.backgroundImage}
        address={barbershopConfig.hero.address}
      />
      
      <BarbershopServices
      title={barbershopConfig.services.title}
      items={barbershopConfig.services.items}
      />

      <a href="/">Home</a>


    </main>
  )
}
