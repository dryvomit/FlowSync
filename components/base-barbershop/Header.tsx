"use client"


import { useState } from "react"
import { useScrolled } from "@/hooks/useScrolled"

type HeaderProps = {
  brandName: string
  logo?: string
  phone: string
  hours: string
  lang?: "EN" | "GR"
  renderHeader: (scrolled: boolean, currentLang: "EN" | "GR", toggleLang: () => void) => React.ReactNode
}

export default function Header({
  brandName,
  logo,
  phone,
  hours,
  lang = "EN",
  renderHeader,
}: HeaderProps) {
  const scrolled = useScrolled()
  const [currentLang, setCurrentLang] = useState<"EN" | "GR">(lang)

  const toggleLang = () => setCurrentLang(prev => prev === "EN" ? "GR" : "EN")

  return (
    <>
      {renderHeader(scrolled, currentLang, toggleLang)}
    </>
  )
}



//Logo, BradName, LanguageSwitcher, ContactInfo.
