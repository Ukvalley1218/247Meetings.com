/** Emits schema.org structured data. `data`: an object or an array of objects. */
export default function JsonLd({ data }) {
  const items = Array.isArray(data) ? data : [data]
  return items.map((item, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
  ))
}
