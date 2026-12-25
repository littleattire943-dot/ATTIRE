import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-semibold">Oops, this page is not here</h1>
      <Link href="/" className="btn">Go home</Link>
    </main>
  );
}
