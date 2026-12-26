import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Shell from "@/components/store/Shell";
import { getPosts } from "@/lib/content";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Blog: Baby Care and Gift Ideas",
  description: "Simple baby care notes and newborn gift ideas for parents in Pakistan.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <Shell>
      <div className="mx-auto max-w-4xl px-4 py-6">
        <h1 className="mb-4 text-3xl font-semibold">Blog</h1>
        {posts.length === 0 && <p className="card">Our first stories are coming soon ♥</p>}
        <ul className="grid gap-4 sm:grid-cols-2">
          {posts.map((p) => (
            <li key={p.id}>
              <Link href={`/blog/${p.slug}`} className="card block h-full">
                {p.cover && <Image src={p.cover} alt="" width={600} height={400} sizes="(min-width: 640px) 420px, 100vw" className="mb-3 aspect-[3/2] w-full rounded-xl object-cover" />}
                <h2 className="text-xl font-semibold">{p.title}</h2>
                <p className="mt-1 text-sm text-mocha">{p.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}
