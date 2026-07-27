"use client"

import BaseServices from "@/components/base/Services"

type ServiceItem = {
  name: string
  price: string
  duration: string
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
        <section className="bg-zinc-900 py-20 px-6">
          <div className="max-w-6xl mx-auto">

            <h2 className="text-3xl font-bold text-white text-center mb-12 tracking-tight">
              {title}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((service, index) => (
                <div
                  key={index}
                  className="bg-zinc-800 rounded-xl px-6 py-8 flex flex-col gap-2 hover:bg-zinc-700 transition"
                >
                  <span className="text-white font-semibold text-lg">
                    {service.name}
                  </span>
                  <span className="text-gray-400 text-sm">
                    {service.duration}
                  </span>
                  <span className="text-white font-bold text-2xl mt-2">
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