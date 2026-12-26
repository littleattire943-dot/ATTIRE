import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shell from "@/components/store/Shell";
import { asArticle, excerpt, getPolicy, POLICIES, type PolicySlug } from "@/lib/content";

export const revalidate = 60;
export const generateStaticParams = () => Object.keys(POLICIES).map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const isPolicy = (s: string): s is PolicySlug => Object.hasOwn(POLICIES, s);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isPolicy(slug)) return {};
  return { title: POLICIES[slug].title, description: excerpt(await getPolicy(slug)), alternates: { canonical: `/policies/${slug}` } };
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  if (!isPolicy(slug)) notFound();
  const content = await getPolicy(slug);
  return (
    <Shell>
      <article className="mx-auto max-w-2xl px-4 py-6">
        <h1 className="mb-4 text-3xl font-semibold">{POLICIES[slug].title}</h1>
        <div className="rich" dangerouslySetInnerHTML={{ __html: asArticle(content) }} />
      </article>
    </Shell>
  );
}
