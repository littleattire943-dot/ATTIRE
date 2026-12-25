import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

// Temporary "opening soon" page. The full homepage is Phase 2.
const has = (file: string) => existsSync(join(process.cwd(), "public", "images", file));

export default function HomePage() {
  const mobile = has("hero-mobile.jpg");
  const desktop = has("hero-desktop.jpg");

  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col items-center justify-center gap-6 px-4 py-10 text-center">
      {has("logo.png") && <Image src="/images/logo.png" alt="LittleAttire.pk logo" width={240} height={80} priority />}
      <h1 className="text-4xl font-semibold sm:text-5xl">LittleAttire.pk</h1>
      <p className="max-w-md text-lg text-mocha">Made with Love ♥ Perfect for Every Little One. Our little shop is opening soon.</p>
      {mobile && (
        <Image src="/images/hero-mobile.jpg" alt="Baby clothes and gift sets from LittleAttire"
          width={1080} height={1350} priority sizes="100vw"
          className={`h-auto w-full rounded-3xl ${desktop ? "sm:hidden" : "max-w-md"}`} />
      )}
      {desktop && (
        <Image src="/images/hero-desktop.jpg" alt="Baby clothes and gift sets from LittleAttire"
          width={1920} height={800} sizes="(min-width: 1024px) 1024px, 100vw"
          loading={mobile ? "lazy" : "eager"}
          className={`h-auto w-full rounded-3xl ${mobile ? "hidden sm:block" : ""}`} />
      )}
      <p className="rounded-full bg-peach px-5 py-2 font-bold">Cash on Delivery nationwide</p>
    </main>
  );
}
