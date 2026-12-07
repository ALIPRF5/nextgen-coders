export default function BoardCard({ number, label, display, name, photo, photoAlt }) {
  return (
    <article
      data-reveal
      className="perk perk-yellow relative flex min-h-[320px] flex-col justify-between p-6 sm:min-h-[340px] sm:p-8"
    >
      <p className="relative text-[11px] font-extrabold uppercase tracking-[0.16em] text-night/55">
        {number} · {label}
      </p>

      <div className="relative mt-6 flex items-end justify-between gap-4">
        <div className="min-w-0 pb-1">
          <p className="display display-tight text-4xl leading-none sm:text-5xl">{display}</p>
          <p className="mt-4 text-[15px] font-bold">{name}</p>
        </div>

        <div className="w-[47%] max-w-[200px] shrink-0">
          <img
            src={photo}
            alt={photoAlt ?? name}
            width="660"
            height="860"
            loading="lazy"
            decoding="async"
            className="aspect-[3/4] w-full rounded-[4px] border border-night/20 object-cover"
          />
        </div>
      </div>
    </article>
  )
}
