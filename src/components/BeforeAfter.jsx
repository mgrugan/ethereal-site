import { asset } from '../lib/asset.js'

/** One before and after pair, shown side by side at the photos' own shape.
    Give `width` a CSS length to cap it, for example by window height. */
export default function BeforeAfter({ result, width, eager = false, caption = true }) {
  const { before, after, w, h } = result
  const loading = eager ? 'eager' : 'lazy'
  return (
    <figure className="fade-in mx-auto w-full" style={width ? { maxWidth: width } : undefined}>
      <div className="grid grid-cols-2 gap-1.5 md:gap-2">
        {[['Before', before], ['After', after]].map(([label, src]) => (
          <div key={label}>
            <img src={asset(src)} alt={`${label}: ${result.caption}`} width={w} height={h} loading={loading} decoding="async" className="h-auto w-full" />
            <p className="mt-2 text-[0.95rem] text-umber">{label}</p>
          </div>
        ))}
      </div>
      {caption && <figcaption className="mt-1">{result.caption}</figcaption>}
    </figure>
  )
}
