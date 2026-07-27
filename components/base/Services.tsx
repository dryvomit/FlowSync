"use client"

type ServiceItem = {
  name: string
  price: string
  duration: string
}

type ServicesProps = {
  title: string
  items: ServiceItem[]
  renderServices: (props: {
    title: string
    items: ServiceItem[]
  }) => React.ReactNode
}

export default function Services({
  title,
  items,
  renderServices,
}: ServicesProps) {
  return (
    <>
      {renderServices({ title, items })}
    </>
  )
}