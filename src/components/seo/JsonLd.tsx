/**
 * Renders JSON-LD as one <script> per schema object. Safe for server components.
 *
 * Each object is emitted in its own tag (rather than a single top-level JSON
 * array) so every script is a standalone node with its own `@context`. That's
 * the most widely-compatible form: some crawlers and browser SEO extensions
 * assume each ld+json script parses to an object and read `data["@context"]`
 * directly — a top-level array would leave that undefined and make them throw.
 */
export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          // JSON.stringify output is schema data we control — safe to inline.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
