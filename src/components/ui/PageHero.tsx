type PageHeroProps = {
  title: string;
  imageUrl?: string;
  overlay?: boolean;
};

export function PageHero({ title, imageUrl, overlay = true }: PageHeroProps) {
  return (
    <div
      className="relative flex min-h-[280px] items-center justify-center bg-navy md:min-h-[340px]"
      style={
        imageUrl
          ? {
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {imageUrl && overlay ? (
        <div className="absolute inset-0 bg-navy/55" aria-hidden />
      ) : null}
      <h1 className="relative z-10 font-display text-5xl font-bold tracking-wide text-white uppercase md:text-6xl lg:text-7xl">
        {title}
      </h1>
    </div>
  );
}
