import Script from "next/script"

type JsonLd = Record<string, unknown>

export function StructuredData({ data }: { data: JsonLd | JsonLd[] }) {
  const items = Array.isArray(data) ? data : [data]
  return (
    <>
      {items.map((item, idx) => (
        <Script
          key={idx}
          id={`structured-data-${idx}`}
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  )
}
