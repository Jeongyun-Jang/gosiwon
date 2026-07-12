type JsonLd = Record<string, unknown>

// Rendered as inline <script> tags so the JSON-LD is present in the
// statically exported HTML — crawlers must not depend on JS execution.
export function StructuredData({ data }: { data: JsonLd | JsonLd[] }) {
  const items = Array.isArray(data) ? data : [data]
  return (
    <>
      {items.map((item, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  )
}
