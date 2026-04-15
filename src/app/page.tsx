export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        Next.js + Tailwind CSS v4 + shadcn/ui
      </h1>
      <p className="text-lg text-gray-500">
        Tailwind v4 is active — styled with{" "}
        <code className="rounded bg-gray-100 px-1.5 py-0.5 text-sm font-mono">
          @import "tailwindcss"
        </code>
      </p>
    </main>
  );
}
