type MapEmbedProps = {
  title: string;
  src: string;
  loading?: "eager" | "lazy";
  /** Crops Google Maps chrome so the pin sits in the card. */
  cropped?: boolean;
  className?: string;
};

export function MapEmbed({
  title,
  src,
  loading = "lazy",
  cropped = false,
  className = "",
}: MapEmbedProps) {
  if (!cropped) {
    return (
      <div className="bg-[#e7e1d6]">
        <iframe
          title={title}
          src={src}
          loading={loading}
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[360px] w-full border-0"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#e6dfd2] ${className}`.trim()}>
      <iframe
        title={title}
        src={src}
        loading={loading}
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute -top-[146px] -left-8 h-[calc(100%+190px)] w-[calc(100%+4rem)] border-0"
      />
      <span className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(107,79,50,0.28)]" />
    </div>
  );
}
