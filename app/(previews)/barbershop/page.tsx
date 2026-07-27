"use client"

import BarbershopHero from "@/components/templates/barbershop/Hero"
import BarbershopHeader from "@/components/templates/barbershop/Header"
import BarbershopServies from "@/components/templates/barbershop/Services"
import { barbershopConfig } from "@/config/barbershop"
import BarbershopServices from "@/components/templates/barbershop/Services"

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
