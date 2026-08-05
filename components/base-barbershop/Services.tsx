"use client"

type ServicesProps<T> = {
  title: string
  items: T[]
  renderServices: (props: {
    title: string
    items: T[]
  }) => React.ReactNode
}

export default function Services<T>({
  title,
  items,
  renderServices,
}: ServicesProps<T>) {
  return (
    <>
      {renderServices({ title, items })}
    </>
  )
}