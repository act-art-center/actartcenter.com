import Image from "next/image";
import { Container } from "@/components/shared/Container";

export function PageHero({
  title,
  subtitle,
  label,
  imageSrc,
  imageAlt,
}: {
  title: string;
  subtitle?: React.ReactNode;
  label?: string;
  imageSrc: string;
  imageAlt: string;
}) {
  if (imageSrc.startsWith("/characters/")) {
    return (
      <section className="bg-cream pt-28 pb-10 lg:pt-32 lg:pb-14">
        <Container className="grid items-center gap-6 md:grid-cols-[3fr_2fr] lg:gap-12">
          <div>
            {label && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary-700">
                {label}
              </p>
            )}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-night lg:text-5xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-charcoal/80">{subtitle}</p>
            )}
          </div>
          <figure>
            <div className="relative h-52 md:h-64 lg:h-80">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 767px) 100vw, (max-width: 1280px) 40vw, 480px"
              />
            </div>
            <figcaption className="mt-2 text-center text-[11px] text-charcoal/70">
              (c)ACT ART CENTER
            </figcaption>
          </figure>
        </Container>
      </section>
    );
  }

  return (
    <section className="relative min-h-[40vh] lg:min-h-[50vh] flex items-end overflow-hidden">
      {/* Background image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/30 to-night/10" />

      {/* Content */}
      <Container className="relative z-10 pb-12 lg:pb-16 pt-32">
        {label && (
          <p className="text-white/60 text-xs font-medium tracking-widest uppercase mb-3">
            {label}
          </p>
        )}
        <h1 className="text-white text-3xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-white/80 max-w-xl text-lg leading-relaxed">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
