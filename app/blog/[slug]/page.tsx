import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/store/JsonLd";
import Shell from "@/components/store/Shell";
import { asArticle, getPosts } from "@/lib/content";

export const revalidate = 60;
export const generateStaticParams = () => [];

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return (await getPosts()).find((p) => p.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.description, ...(p.cover && { images: [p.cover] }) },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();
  return (
    <Shell>
      <article className="mx-auto max-w-2xl px-4 py-6">
        <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, datePublished: post.date, ...(post.cover && { image: post.cover }) }} />
        <Link href="/blog" className="inline-block py-2 text-sm font-bold underline">← Blog</Link>
        <h1 className="mb-3 text-3xl font-semibold">{post.title}</h1>
        {post.cover && <Image src={post.cover} alt="" width={1200} height={800} priority sizes="(min-width: 672px) 640px, 100vw" className="mb-4 h-auto w-full rounded-3xl" />}
        {/* Content is cleaned on the server before it is saved. */}
        <div className="rich" dangerouslySetInnerHTML={{ __html: asArticle(post.content) }} />
      </article>
    </Shell>
  );
}
