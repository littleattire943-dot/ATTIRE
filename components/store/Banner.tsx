import { getImageProps } from "next/image";
import Link from "next/link";

type Props = {
  desktop: string; mobile: string; showText: boolean;
  heading: string; subheading: string; label: string; href: string;
};

// Phones get the tall image (1080x1350), computers the wide one (1920x800).
export default function Banner({ desktop, mobile, showText, heading, subheading, label, href }: Props) {
  const alt = showText ? "" : heading;
  const wide = getImageProps({ alt, src: desktop, width: 1920, height: 800, sizes: "100vw" }).props;
  const tall = getImageProps({ alt, src: mobile, width: 1080, height: 1350, sizes: "100vw" }).props;
  const picture = (
    <picture>
      <source media="(min-width: 768px)" srcSet={wide.srcSet} sizes="100vw" />
      <img {...tall} alt={alt} fetchPriority="high" loading="eager"
        className="aspect-[4/5] w-full object-cover md:aspect-[12/5]" />
    </picture>
  );

  // Text already designed inside the image: the whole banner is one link.
  if (!showText) {
    return (
      <section>
        <h1 className="sr-only">{heading}</h1>
        <Link href={href} className="block bg-peach">{picture}</Link>
      </section>
    );
  }
  return (
    <section className="relative bg-peach">
      {picture}
      <div className="absolute inset-x-4 bottom-4 space-y-2 rounded-3xl bg-cream/90 p-4 md:inset-x-auto md:bottom-auto md:left-[6%] md:top-1/2 md:max-w-md md:-translate-y-1/2 md:p-8">
        <h1 className="text-3xl font-semibold leading-tight md:text-4xl">{heading}</h1>
        <p className="text-mocha">{subheading}</p>
        <Link href={href} className="btn">{label}</Link>
      </div>
    </section>
  );
}
