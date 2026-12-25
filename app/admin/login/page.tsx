import LoginForm from "@/components/admin/LoginForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="card w-full max-w-sm p-6">
        <h1 className="mb-4 text-2xl font-semibold">LittleAttire Admin</h1>
        {error === "not-admin" && (
          <p role="alert" className="mb-3 rounded-xl bg-blush p-3 text-sm">
            This account is not an admin. Run make-admin.sql for this email.
          </p>
        )}
        <LoginForm />
      </div>
    </main>
  );
}
