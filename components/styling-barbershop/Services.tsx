"use client"

import BaseServices from "@/components/base-barbershop/Services"

type ServiceItem = {
  name: string
  price: string
  duration: string
  description?: string
}

type BarbershopServicesProps = {
  title: string
  items: ServiceItem[]
}

export default function BarbershopServices({
  title,
  items,
}: BarbershopServicesProps) {
  return (
    <BaseServices
      title={title}
      items={items}
      renderServices={({ title, items }) => (
        <section
          id="services"
          style={{
            backgroundColor: "#0B0B0B",
            padding: "128px 80px",
          }}
        >
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

            <h2
              style={{
                fontFamily: "var(--font-bebas), sans-serif",
                color: "#F3EFE8",
                fontSize: "52px",
                letterSpacing: "0.02em",
                textTransform: "uppercase",
                marginBottom: "64px",
                textAlign: "center",
              }}
            >
              {title}
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "24px",
              }}
            >
              {items.map((service, index) => (
                <div
                  key={index}
                  style={{
                    backgroundColor: "#171717",
                    borderRadius: "18px",
                    padding: "32px",
                    border: "1px solid transparent",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
                    transition: "all 400ms cubic-bezier(0.22, 1, 0.36, 1)",
                    cursor: "default",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "#B08B57"
                    e.currentTarget.style.boxShadow = "0 20px 50px rgba(0,0,0,0.28)"
                    e.currentTarget.style.transform = "translateY(-4px)"
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "transparent"
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.18)"
                    e.currentTarget.style.transform = "translateY(0)"
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-bebas), sans-serif",
                      color: "#F3EFE8",
                      fontSize: "26px",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {service.name}
                  </span>

                  <span
                    style={{
                      fontFamily: "var(--font-inter), sans-serif",
                      color: "#F3EFE8",
                      opacity: 0.4,
                      fontSize: "13px",
                    }}
                  >
                    {service.duration}
                  </span>

                  {service.description && (
                    <p
                      style={{
                        fontFamily: "var(--font-inter), sans-serif",
                        color: "#F3EFE8",
                        opacity: 0.55,
                        fontSize: "14px",
                        lineHeight: 1.6,
                        marginTop: "8px",
                      }}
                    >
                      {service.description}
                    </p>
                  )}

                  <span
                    style={{
                      fontFamily: "var(--font-bebas), sans-serif",
                      color: "#B08B57",
                      fontSize: "32px",
                      marginTop: "16px",
                    }}
                  >
                    {service.price}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}
    />
  )
}